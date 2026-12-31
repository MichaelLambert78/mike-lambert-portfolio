#!/usr/bin/env bash
# deploy-portfolio.sh - put a merged portfolio pull request on the live site.
#
# Usage (works from fish too):
#   bash ~/Projects/mike-lambert-portfolio/deploy/deploy-portfolio.sh <PR number> --dry-run
#   bash ~/Projects/mike-lambert-portfolio/deploy/deploy-portfolio.sh <PR number>
#
# Always run --dry-run first. It only looks: it checks GitHub, builds the site
# on this computer, finds the live site in the container, shows what would
# change and which old backups would be deleted, and checks there is room.
# It changes nothing on the server.
#
# Settings come from .env.deploy in the repo folder (ignored by git, so the
# server addresses never land in this public repo). See deploy/env.deploy.example.
#
# What it does, in order:
#   1. Checks GitHub: the PR must already be merged into main.
#   2. Builds the static site from merged main on this computer
#      (npm ci + npm run export:selfhost) in a throwaway folder.
#   3. Finds the live site inside the container (via the Proxmox host): nginx
#      must be what answers on port 80, and its web root must be the expected
#      folder. Anything unexpected stops the script before it changes anything.
#   4. Makes room: keeps only the newest "before-pr" backups (3 in total,
#      counting the one about to be made) and deletes half-finished ones.
#   5. Backs up the live web folder and the nginx site config to
#      /root/portfolio-backups/ in the container. The backup is written under a
#      temporary name and only gets its real name once it is complete.
#   6. Uploads the new site next to the live one, copies over the live files that
#      are not in git (gala/*.jpg, assets/brand/*), matches the live folder's owner,
#      then swaps the new folder in. nginx is not restarted or reloaded; it just
#      starts serving the new files. The stats service on :8080 is not touched.
#   7. Checks the site answers locally with the new version, then publicly.
#   If anything fails before the swap, the live site was never changed. If the
#   swap itself fails, the old folder is put back. An undo command is printed
#   whenever there is a finished backup to undo to.

set -Eeuo pipefail

# Until the live site is touched, any unexpected failure just stops with a
# message (later on, a fuller handler takes over and puts the old site back).
trap 'printf "\nSTOPPED: unexpected error on line %s (see above). Nothing on the server was changed.\n" "$LINENO" >&2' ERR

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="${PORTFOLIO_REPO_DIR:-$(cd "$SCRIPT_DIR/.." && pwd)}"

# Local, untracked settings: PORTFOLIO_PROXMOX, PORTFOLIO_CT, and optionally
# PORTFOLIO_WEBROOT and PORTFOLIO_PUBLIC_URL.
# Read as plain KEY=value lines (not run as a script), so a typo or a leftover
# <placeholder> gives a clear message instead of a bash syntax error.
ENV_FILE="$REPO_DIR/.env.deploy"
if [[ -f "$ENV_FILE" ]]; then
  lineno=0
  while IFS= read -r line || [[ -n "$line" ]]; do
    lineno=$((lineno + 1))
    line="${line%$'\r'}"
    [[ "$line" =~ ^[[:space:]]*(#|$) ]] && continue
    if [[ "$line" =~ ^[[:space:]]*(PORTFOLIO_[A-Z0-9_]+)[[:space:]]*=[[:space:]]*(.*)$ ]]; then
      key="${BASH_REMATCH[1]}"; val="${BASH_REMATCH[2]}"
      val="${val%"${val##*[![:space:]]}"}"
      if [[ "$val" =~ ^\"(.*)\"$ || "$val" =~ ^\'(.*)\'$ ]]; then val="${BASH_REMATCH[1]}"; fi
      if [[ "$val" == *"<"* || "$val" == *">"* ]]; then
        printf '\nSTOPPED: %s line %d still has a placeholder: %s\n' "$ENV_FILE" "$lineno" "$line" >&2; exit 1
      fi
      # Settings already in the environment win over the file.
      [[ -n "${!key:-}" ]] || printf -v "$key" '%s' "$val"
    else
      printf '\nSTOPPED: %s line %d is not a PORTFOLIO_...=value setting: %s\n' "$ENV_FILE" "$lineno" "$line" >&2; exit 1
    fi
  done <"$ENV_FILE"
fi

PROXMOX="${PORTFOLIO_PROXMOX:-}"
CT="${PORTFOLIO_CT:-}"
WEBROOT="${PORTFOLIO_WEBROOT:-/var/www/portfolio}"
PUBLIC_URL="${PORTFOLIO_PUBLIC_URL:-https://projects.waffle-cloud.com}"
BACKUP_DIR=/root/portfolio-backups
KEEP=3                      # how many before-pr backups to have after a deploy
# Files on the live site that are not in git and must survive a deploy:
#   gala/*.jpg      client-owned Gala Productions images (kept out of the public repo)
#   assets/brand/*  the original hand-added logo files; the site now uses /brand/,
#                   but old links (e.g. a dashboard icon) may still point here
PRESERVE_GLOBS=("gala/*.jpg" "assets/brand/*")
is_preserved() {
  local g
  for g in "${PRESERVE_GLOBS[@]}"; do
    # shellcheck disable=SC2053
    [[ "$1" == $g ]] && return 0
  done
  return 1
}

# Give up on a dead connection instead of sitting there forever.
SSH=(ssh -o ConnectTimeout=15 -o ServerAliveInterval=15 -o ServerAliveCountMax=4)

say()  { printf '\n==> %s\n' "$*"; }
fail() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }

PR=""; DRY=0
for arg in "$@"; do
  case "$arg" in
    --dry-run|-n) DRY=1 ;;
    *) PR="$arg" ;;
  esac
done

[[ "$PR" =~ ^[0-9]+$ ]] || fail "give the pull request number, e.g.  bash deploy/deploy-portfolio.sh 3 --dry-run"
[[ -f "$ENV_FILE" || ( -n "$PROXMOX" && -n "$CT" ) ]] || fail "no settings file. Run:  cp $REPO_DIR/deploy/env.deploy.example $ENV_FILE  and fill it in."
[[ -n "$PROXMOX" ]] || fail "PORTFOLIO_PROXMOX is empty in $ENV_FILE (e.g. PORTFOLIO_PROXMOX=root@your-proxmox-host)"
[[ -n "$CT" ]] || fail "PORTFOLIO_CT is empty in $ENV_FILE (the portfolio container's number)"
[[ "$CT" =~ ^[0-9]+$ ]] || fail "PORTFOLIO_CT must be a container number"
[[ "$WEBROOT" =~ ^/[A-Za-z0-9._/-]+$ && "$WEBROOT" != "/" ]] || fail "PORTFOLIO_WEBROOT looks wrong: $WEBROOT"
WEBROOT="${WEBROOT%/}"
cd "$REPO_DIR" || fail "can't find $REPO_DIR"
[[ $DRY == 1 ]] && say "Dry run: only looking, nothing on the server will be changed."

for tool in git node npm tar ssh curl; do
  command -v "$tool" >/dev/null || fail "$tool is not installed on this computer"
done
node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=13)?0:1)' \
  || fail "Node $(node -v) is too old; the build needs Node 22.13 or newer"

# --- 1. Is the PR merged? -------------------------------------------------
say "Getting the latest main from GitHub"
# --foreground lets ssh ask for a key passphrase; without it the question is
# hidden and the fetch hangs until the time limit.
timeout --foreground 90 git fetch --quiet origin main || fail "couldn't reach GitHub (git fetch failed or took longer than 90 seconds)"

merge=$(git log origin/main --format='%h %s' -E \
          --grep="^Merge pull request #$PR from" --grep="\(#$PR\)$" | head -1)
[[ -n "$merge" ]] || fail "PR #$PR is not merged into main yet. Merge it on GitHub first."
COMMIT=$(git rev-parse --short=12 origin/main)
echo "PR #$PR is merged ($merge). main is at $COMMIT."

# --- 2. Build the site locally -------------------------------------------
say "Building main ($COMMIT) on this computer (about a minute)"
WORK=$(mktemp -d "${TMPDIR:-/tmp}/portfolio-deploy.XXXXXX")
cleanup_local() { rm -rf -- "$WORK"; }
trap cleanup_local EXIT

git archive --format=tar origin/main | tar -x -C "$WORK"
(
  cd "$WORK"
  npm ci --no-audit --no-fund >"$WORK/.npm-ci.log" 2>&1 \
    || { tail -20 "$WORK/.npm-ci.log"; exit 1; }
  npm run export:selfhost >"$WORK/.export.log" 2>&1 \
    || { tail -30 "$WORK/.export.log"; exit 1; }
) || fail "the build failed (see above). Nothing on the server was touched."

DIST="$WORK/selfhost-dist"
grep -q "Known State" "$DIST/index.html" || fail "the built page looks wrong (no 'Known State'). Nothing on the server was touched."
STAMP=$(date +%Y%m%d-%H%M%S)
printf 'commit %s\npr %s\nbuilt %s\n' "$(git rev-parse origin/main)" "$PR" "$STAMP" >"$DIST/version.txt"
find "$DIST" -type f | sed "s|^$DIST/||" | LC_ALL=C sort >"$WORK/new-files.txt"
echo "Built $(wc -l <"$WORK/new-files.txt") files ($(du -sh "$DIST" | cut -f1))."

# --- 3. Find the live site on the server ---------------------------------
say "Finding the live site inside container $CT"
info=$("${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -s -- $WEBROOT" <<'REMOTE'
set -e
root=$1
listener=$(ss -Hltnp 'sport = :80' 2>/dev/null | head -1)
case "$listener" in
  *nginx*) ;;
  "") echo "ERROR nothing-on-80"; exit 0 ;;
  *) echo "ERROR not-nginx $listener"; exit 0 ;;
esac
roots=$(nginx -T 2>/dev/null | awk '$1=="root"{gsub(";","",$2); print $2}' | sort -u | tr '\n' ' ')
case " $roots " in
  *" $root "*) ;;
  *) echo "ERROR root-mismatch $roots"; exit 0 ;;
esac
[ -f "$root/index.html" ] || { echo "ERROR no-index"; exit 0; }
if [ -f "$root/version.txt" ]; then live=$(awk '$1=="commit"{print substr($2,1,12)}' "$root/version.txt")
else live="unknown (deployed before this script)"; fi
owner=$(stat -c %U:%G "$root")
echo "OK|$live|$owner"
REMOTE
) || fail "couldn't connect to $PROXMOX (is the server on and ssh set up?)"

case "$info" in
  "ERROR nothing-on-80"*) fail "nothing is listening on port 80 in container $CT" ;;
  "ERROR not-nginx"*)     fail "port 80 in container $CT is not nginx: ${info#ERROR not-nginx }" ;;
  "ERROR root-mismatch"*) fail "nginx in container $CT does not serve $WEBROOT (its roots: ${info#ERROR root-mismatch }). Set PORTFOLIO_WEBROOT." ;;
  "ERROR no-index"*)      fail "$WEBROOT/index.html is missing in container $CT" ;;
  OK*) ;;
  *) fail "unexpected answer from container $CT: $info" ;;
esac
IFS='|' read -r _ LIVE OWNER <<<"$info"
echo "Web folder: $WEBROOT   Owner: $OWNER   Live version now: $LIVE"

# What changes? Compare file lists (hashed asset names change every build).
# Both lists are sorted here in the C locale, so this computer's and the
# container's different locales can't disagree about the order.
"${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -c 'cd $WEBROOT && find . -type f | sed \"s|^\\./||\"'" | LC_ALL=C sort >"$WORK/live-files.txt"
added=$(LC_ALL=C comm -13 "$WORK/live-files.txt" "$WORK/new-files.txt" | wc -l)
preserved=$(cd "$WORK" && LC_ALL=C comm -23 live-files.txt new-files.txt | while read -r f; do
  is_preserved "$f" && echo "$f"; done || true)
dropped=$(LC_ALL=C comm -23 "$WORK/live-files.txt" "$WORK/new-files.txt" | while read -r f; do
  is_preserved "$f" || echo "$f"; done || true)
same_index=no
if "${SSH[@]}" "$PROXMOX" "pct exec $CT -- cat $WEBROOT/index.html" | cmp -s - "$DIST/index.html"; then same_index=yes; fi
echo "New files: $added.   index.html identical to live: $same_index."
if [[ -n "$preserved" ]]; then
  echo "Files kept from the live site (not in git):"; printf '  %s\n' $preserved
fi
if [[ "$preserved" != *gala/* ]]; then
  echo "WARNING: no private gala/*.jpg images on the live site to keep; the Gala comparison will show broken images."
fi
if [[ -n "$dropped" ]]; then
  echo "Files on the live site that the new build doesn't have (they stay in the backup):"
  printf '  %s\n' $dropped | head -40
fi

# --- 4. Make room for the backup -----------------------------------------
say "Tidying old backups and checking there is room"
if ! "${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -s -- $WEBROOT $BACKUP_DIR $KEEP $DRY" <<'REMOTE'
set -eu
dir=$1; bdir=$2; keep=$3; dry=$4
if [ "$dry" = 1 ] && [ ! -d "$bdir" ]; then
  echo "  $bdir doesn't exist yet; it will be created"
else
  mkdir -p "$bdir"; cd "$bdir"
fi
freed=0
remove() {   # remove <file> <why>
  kb=$(du -k "$1" | cut -f1); freed=$((freed + kb))
  if [ "$dry" = 1 ]; then echo "  would delete $1 ($(du -h "$1" | cut -f1), $2)"
  else echo "  deleting $1 ($(du -h "$1" | cut -f1), $2)"; rm -f -- "$1"; fi
}
good=""; newest=""
if [ -d "$bdir" ]; then
  # Finished backups are always private (600); anything else is half-finished.
  for f in $(ls -1t before-pr*.tar.gz before-pr*.tar.gz.partial 2>/dev/null); do
    case "$f" in
      *.partial) remove "$f" "half-finished" ;;
      *) if [ "$(stat -c %a "$f")" = 600 ]; then good="$good $f"; else remove "$f" "half-finished"; fi ;;
    esac
  done
  # Keep the newest (keep - 1) finished ones; the new backup makes it $keep.
  n=0
  for f in $good; do
    n=$((n + 1))
    if [ "$n" -eq 1 ]; then newest=$f; fi
    if [ "$n" -ge "$keep" ]; then remove "$f" "old"; fi
  done
fi
[ "$freed" -gt 0 ] || echo "  nothing to delete"
# Room for the backup (about the size of the site, plus 20%) and the new copy.
need=$(( $(du -sk "$dir" | cut -f1) * 24 / 10 + 10240 ))
check=$bdir; [ -d "$check" ] || check=/root
free=$(( $(df -Pk "$check" | awk 'NR==2 {print $4}') ))
[ "$dry" = 1 ] && free=$((free + freed))
mb() { awk -v k="$1" 'BEGIN { printf "%.1f MB", k / 1024 }'; }
echo "  free space: $(mb "$free"), the backup and new copy need about $(mb "$need")"
if [ "$free" -lt "$need" ]; then
  echo "  NOT ENOUGH ROOM."
  exit 3
fi
REMOTE
then
  fail "there isn't enough room, or the server stopped answering (see above). The live site was not touched."
fi

if [[ $DRY == 1 ]]; then
  say "Dry run finished. Nothing on the server was changed. Run it again without --dry-run to deploy."
  exit 0
fi

BACKUP="$BACKUP_DIR/before-pr$PR-$STAMP.tar.gz"
NEWDIR="$WEBROOT.new-$STAMP"
PREVDIR="$WEBROOT.prev-$STAMP"
UNDO="ssh $PROXMOX \"pct exec $CT -- bash -c 'mv $WEBROOT $WEBROOT.undone-$STAMP && tar -xzf $BACKUP -C / ${WEBROOT#/}'\""
BACKUP_DONE=""

# From here on, never leave the site half-changed.
on_error() {
  trap - ERR
  echo >&2
  echo "Something went wrong. Making sure the old site is in place..." >&2
  "${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -c '
    rm -f $BACKUP.partial
    if [ ! -d $WEBROOT ] && [ -d $PREVDIR ]; then mv $PREVDIR $WEBROOT; fi
    if [ -d $NEWDIR ]; then rm -rf -- $NEWDIR; fi
    [ -f $WEBROOT/index.html ]'" \
    && echo "The site folder is in place." >&2 \
    || echo "WARNING: couldn't confirm $WEBROOT is in place in container $CT. Check it before anything else." >&2
  if [[ -n "$BACKUP_DONE" ]]; then
    echo "To put back exactly what was live before, run:" >&2
    echo "  $UNDO" >&2
  else
    echo "No backup was made this time, but the live site wasn't changed either," >&2
    echo "so it is still on $LIVE and there is nothing to undo." >&2
  fi
}
trap on_error ERR

# --- 5. Back up -----------------------------------------------------------
say "Backing up the live site"
"${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -s -- $WEBROOT $BACKUP" <<'REMOTE'
set -u
dir=$1; backup=$2
tmp="$backup.partial"
trap 'rm -f -- "$tmp"' EXIT HUP INT TERM
mkdir -p "$(dirname "$backup")"
extra=""
for p in etc/nginx/sites-available etc/nginx/sites-enabled etc/nginx/conf.d; do
  [ -e "/$p" ] && extra="$extra $p"
done
umask 077
if tar -czf "$tmp" -C / "${dir#/}" $extra && chmod 600 "$tmp" && mv -- "$tmp" "$backup"; then
  trap - EXIT HUP INT TERM
  ls -lh "$backup"
else
  rm -f -- "$tmp"
  echo "The backup didn't finish (is the disk full?). The half-written file was deleted."
  exit 1
fi
REMOTE
BACKUP_DONE=yes

# --- 6. Upload and swap ---------------------------------------------------
say "Uploading the new site ($COMMIT)"
"${SSH[@]}" "$PROXMOX" "pct exec $CT -- mkdir -m 755 $NEWDIR"
tar -C "$DIST" -cf - . | "${SSH[@]}" "$PROXMOX" "pct exec $CT -- tar -x --no-same-owner -C $NEWDIR"

say "Swapping it in"
"${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -s -- $WEBROOT $NEWDIR $PREVDIR $OWNER" <<REMOTE
set -eu
live=\$1; new=\$2; prev=\$3; owner=\$4
cd "\$live"
for f in ${PRESERVE_GLOBS[*]}; do
  [ -f "\$f" ] || continue
  mkdir -p "\$new/\$(dirname "\$f")"
  cp -a -- "\$f" "\$new/\$f"
done
chown -R "\$owner" "\$new"
chmod -R u=rwX,go=rX "\$new"
cd /
mv -- "\$live" "\$prev"
if ! mv -- "\$new" "\$live"; then mv -- "\$prev" "\$live"; exit 1; fi
REMOTE
trap - ERR

# --- 7. Check -------------------------------------------------------------
say "Checking the site answers with the new version"
ok=""
for _ in $(seq 1 5); do
  # Ask nginx itself (plain bash, so it works without curl or wget in the container).
  if "${SSH[@]}" "$PROXMOX" "pct exec $CT -- bash -s" <<'REMOTE' | grep -q "$(git rev-parse origin/main)"; then
exec 3<>/dev/tcp/127.0.0.1/80 || exit 1
printf 'GET /version.txt HTTP/1.0\r\nHost: localhost\r\n\r\n' >&3
timeout 10 cat <&3
REMOTE
    ok=yes; break
  fi
  sleep 2
done

if [[ -z "$ok" ]]; then
  echo
  echo "WARNING: the container didn't answer with version $COMMIT."
  echo "The previous site is still next to it at $PREVDIR, and the backup is at $BACKUP."
  echo "To put back what was live before, run:"
  echo "  $UNDO"
  exit 1
fi

# The old copy is in the backup, so the side-by-side copy can go.
"${SSH[@]}" "$PROXMOX" "pct exec $CT -- rm -rf -- $PREVDIR" || echo "(couldn't remove $PREVDIR; harmless)"

public="not checked"
if curl -fsS --max-time 20 "$PUBLIC_URL/version.txt?check=$STAMP" 2>/dev/null | grep -q "$(git rev-parse origin/main)"; then
  public="OK"
else
  public="NOT confirmed yet (Cloudflare or the tunnel may need a moment; try $PUBLIC_URL/version.txt)"
fi

say "Done. The live site is running $COMMIT (was $LIVE)."
echo "Public check: $public"
echo "Backup: $BACKUP (in container $CT)"
echo "If you ever need to undo this deploy, run:"
echo "  $UNDO"

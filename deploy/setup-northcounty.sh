#!/usr/bin/env bash
# setup-northcounty.sh - make the portfolio container answer for northcountywebsites.com.
#
# Usage (works from fish too):
#   bash deploy/setup-northcounty.sh --dry-run   # only looks
#   bash deploy/setup-northcounty.sh
#
# Run after adding the domain to the Cloudflare Tunnel, and again when the nginx file changes. Uses the same
# .env.deploy settings as deploy-portfolio.sh. It adds one nginx file, checks
# the config, reloads nginx, and removes the file again if the portfolio no
# longer answers exactly as before. No site files are changed.
set -Eeuo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="${PORTFOLIO_REPO_DIR:-$DIR/..}/.env.deploy"
DOMAIN=northcountywebsites.com
fail() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }

DRY=0
case "${1:-}" in
  "") ;;
  --dry-run|-n) DRY=1 ;;
  *) fail "the only option is --dry-run" ;;
esac

setting() {   # setting <NAME>: from the environment, else .env.deploy
  local v="${!1:-}"
  if [[ -z "$v" && -f "$ENV_FILE" ]]; then
    v=$(sed -nE "s/^[[:space:]]*$1[[:space:]]*=[[:space:]]*//p" "$ENV_FILE" | tail -1 | tr -d "\r\"'" | sed 's/[[:space:]]*$//')
  fi
  printf '%s' "$v"
}
PROXMOX=$(setting PORTFOLIO_PROXMOX)
CT=$(setting PORTFOLIO_CT)
WEBROOT=$(setting PORTFOLIO_WEBROOT); WEBROOT="${WEBROOT:-/var/www/portfolio}"
[[ -n "$PROXMOX" && "$PROXMOX" != -* ]] || fail "PORTFOLIO_PROXMOX is not set in .env.deploy"
[[ "$CT" =~ ^[0-9]+$ ]] || fail "PORTFOLIO_CT is not set to a container number in .env.deploy"
[[ "$WEBROOT" =~ ^/[A-Za-z0-9._/-]+$ && "$WEBROOT" != "/" ]] || fail "PORTFOLIO_WEBROOT looks wrong"

# The contact form needs n8n's home network address. Without it, that part is left out.
N8N=$(setting PORTFOLIO_N8N); N8N="${N8N%/}"
if [[ -z "$N8N" && -t 0 ]]; then
  read -rp "n8n address as in your browser, such as http://10.0.0.5:5678 (Enter to leave out the contact form): " N8N
  N8N="${N8N%/}"; SAVE_N8N=1
fi
if [[ -n "$N8N" ]]; then
  [[ "$N8N" =~ ^https?://[A-Za-z0-9.-]+(:[0-9]+)?$ ]] || fail "the n8n address should look like http://10.0.0.5:5678"
  if [[ "${SAVE_N8N:-}" == 1 ]]; then
    [[ ! -s "$ENV_FILE" || -z "$(tail -c1 "$ENV_FILE")" ]] || echo >>"$ENV_FILE"
    echo "PORTFOLIO_N8N=$N8N" >>"$ENV_FILE"; echo "Saved in .env.deploy."
  fi
  FORM=(-e "s|@N8N@|$N8N|g")
else
  FORM=(-e '/# contact-form start/,/# contact-form end/d')
fi

# Same for the stats server, the address set_up_stats.sh printed.
STATS=$(setting PORTFOLIO_STATS); STATS="${STATS%/}"
if [[ -z "$STATS" && -t 0 ]]; then
  read -rp "Stats address for the website, such as http://10.0.0.5:8090 (Enter to leave out visit counting): " STATS
  STATS="${STATS%/}"; SAVE_STATS=1
fi
if [[ -n "$STATS" ]]; then
  [[ "$STATS" =~ ^http://[A-Za-z0-9.-]+:[0-9]+$ ]] || fail "the stats address should look like http://10.0.0.5:8090"
  if [[ "${SAVE_STATS:-}" == 1 ]]; then
    [[ ! -s "$ENV_FILE" || -z "$(tail -c1 "$ENV_FILE")" ]] || echo >>"$ENV_FILE"
    echo "PORTFOLIO_STATS=$STATS" >>"$ENV_FILE"; echo "Saved in .env.deploy."
  fi
  FORM+=(-e "s|@STATS@|$STATS|g")
else
  FORM+=(-e '/# stats start/,/# stats end/d')
fi

CONF=$(sed "${FORM[@]}" -e "s|/var/www/portfolio|${WEBROOT%/}|g" "$DIR/northcountywebsites.nginx.conf" | base64 | tr -d '\n')

printf '\n==> %s\n' "Setting up $DOMAIN in container $CT$([[ $DRY == 1 ]] && echo ' (dry run: only looking)')"
ssh -o ConnectTimeout=15 -o ServerAliveInterval=15 -o ServerAliveCountMax=4 "$PROXMOX" \
  "pct exec $CT -- bash -s -- $CONF $DRY ${N8N:-none} ${STATS:-none}" <<'REMOTE' || fail "the setup did not finish (see above)."
set -u
conf=$1; dry=$2; n8n=$3; stats=$4
file=/etc/nginx/conf.d/northcountywebsites.conf
ask() {   # ask <host> <path>: the page nginx gives for that host, without headers
  exec 3<>/dev/tcp/127.0.0.1/80 || return 1
  printf 'GET %s HTTP/1.0\r\nHost: %s\r\n\r\n' "$2" "$1" >&3
  timeout 10 cat <&3 | sed '1,/^\r$/d'
  exec 3>&-
}
nginx -t 2>/dev/null || { echo "nginx already reports a config problem; fix that first (nginx -t)."; exit 1; }
nginx -T 2>/dev/null | grep -Eq '^[[:space:]]*include[[:space:]]+/etc/nginx/conf\.d/\*\.conf;' \
  || { echo "this nginx does not load /etc/nginx/conf.d/*.conf."; exit 1; }
# Without a default server, the new file could take over addresses it should not.
nginx -T 2>/dev/null | grep -Eq '^[[:space:]]*listen[[:space:]]+([0-9.]+:)?80[[:space:]]+default_server' \
  || { echo "the portfolio's nginx site is not marked default_server on port 80."; exit 1; }
before=$(ask projects.waffle-cloud.com / | md5sum)
[ "$(ask projects.waffle-cloud.com / | grep -c 'Mike Lambert')" -gt 0 ] || { echo "the portfolio is not answering on port 80."; exit 1; }
echo "The portfolio answers, and nginx loads conf.d."
if [ "$n8n" != none ]; then
  hostport=${n8n#*://}; port=${hostport##*:}
  case "$hostport" in *:*) ;; *) case "$n8n" in https:*) port=443 ;; *) port=80 ;; esac ;; esac
  timeout 5 bash -c "</dev/tcp/${hostport%%:*}/$port" 2>/dev/null \
    || { echo "this container cannot reach n8n at $n8n. Nothing was changed."; exit 1; }
  echo "This container can reach n8n."
fi
if [ "$stats" != none ]; then
  hostport=${stats#*://}
  timeout 5 bash -c "</dev/tcp/${hostport%%:*}/${hostport##*:}" 2>/dev/null \
    || { echo "this container cannot reach the stats server at $stats. Nothing was changed."; exit 1; }
  echo "This container can reach the stats server."
fi
if [ "$dry" = 1 ]; then
  if [ -e "$file" ]; then echo "Would replace $file and reload nginx."; else echo "Would add $file and reload nginx."; fi
  exit 0
fi
old=""
if [ -e "$file" ]; then old=$(mktemp); cp -p "$file" "$old"; fi
undo() {
  if [ -n "$old" ]; then cp -p "$old" "$file"; else rm -f "$file"; fi
  nginx -t 2>/dev/null && nginx -s reload
  sleep 2
  if [ "$(ask projects.waffle-cloud.com / | md5sum)" = "$before" ]; then echo "Put nginx back as it was. The portfolio is unchanged."
  else echo "WARNING: put the nginx files back, but check the portfolio now."; fi
}
printf '%s' "$conf" | base64 -d >"$file"
if ! nginx -t 2>&1; then undo; exit 1; fi
nginx -s reload
sleep 2
if [ "$(ask projects.waffle-cloud.com / | md5sum)" != "$before" ]; then echo "The portfolio changed after the reload."; undo; exit 1; fi
if [ "$(ask northcountywebsites.com /ready)" != "northcountywebsites ready" ]; then echo "The new site did not answer."; undo; exit 1; fi
if [ -n "$old" ]; then rm -f "$old"; fi
echo "nginx now answers for northcountywebsites.com, and the portfolio is unchanged."
REMOTE

if [[ $DRY == 1 ]]; then
  printf '\n==> Dry run finished. Nothing was changed. Run it again without --dry-run.\n'
  exit 0
fi

printf '\n==> Checking the public addresses\n'
ok=yes
if curl -fsS --max-time 20 "https://$DOMAIN/ready" 2>/dev/null | grep -q "northcountywebsites ready"; then
  echo "https://$DOMAIN: OK"
else ok=no; echo "https://$DOMAIN: NOT reaching this server yet"; fi
where=$(curl -sS -o /dev/null -w '%{redirect_url}' --max-time 20 "https://www.$DOMAIN/" 2>/dev/null || true)
if [[ "$where" == "https://$DOMAIN/" ]]; then echo "https://www.$DOMAIN: OK, forwards to $DOMAIN"
else ok=no; echo "https://www.$DOMAIN: NOT forwarding yet"; fi
if [[ -n "$N8N" ]]; then
  # An empty message is refused by the workflow itself (422), so nothing is saved.
  code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 30 -H "Origin: https://$DOMAIN" -H 'Content-Type: application/json' -d '{}' "https://$DOMAIN/contact/send" 2>/dev/null || true)
  if [[ "$code" == 422 ]]; then echo "Contact form: OK, n8n answers"
  else ok=no; echo "Contact form: NOT ready (answer $code). Is the \"Website contact form\" workflow published in n8n?"; fi
fi
if [[ -n "$STATS" ]]; then
  if curl -fsS --max-time 20 "https://$DOMAIN/stats/status" 2>/dev/null | grep -q "stats"; then echo "Visit counting: OK"
  else ok=no; echo "Visit counting: NOT answering yet"; fi
fi
if [[ $ok == yes ]]; then printf '\n==> Done. The domain is ready for the deploy.\n'
else printf '\n==> The server is ready, but wait with the deploy until every line above says OK.\nFix what it names, give it a few minutes, and run this again.\n'; exit 2; fi

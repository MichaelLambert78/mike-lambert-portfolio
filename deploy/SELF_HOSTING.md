# Self-hosting the portfolio

The production artifact is a static website in `selfhost-dist/`. It does not
depend on ChatGPT Sites, Vinext, Node.js, a database, or an external hosting
platform after export.

## Build

```bash
npm ci
npm run export:selfhost
tar -C selfhost-dist -czf portfolio-site.tar.gz .
```

## Host

Install nginx in a small Debian LXC, copy the archive to the host, and extract
it into `/var/www/portfolio`. Install `deploy/nginx.conf` as the enabled nginx
site. The existing Cloudflare Tunnel can then route the public portfolio
hostname to the LXC's port 80.

## Updating the live site

Changes go in through pull requests. Once a PR is merged into `main`, put it
live from your workstation with `deploy/deploy-portfolio.sh`.

One-time setup:

```bash
cp deploy/env.deploy.example .env.deploy   # then fill in the host and container
```

Every deploy:

```bash
bash deploy/deploy-portfolio.sh <PR number> --dry-run   # look first, changes nothing
bash deploy/deploy-portfolio.sh <PR number>             # deploy
```

The script refuses to run unless the PR is merged. It builds `main` locally
(Node 22.13+), confirms nginx is serving the expected web root in the
container, backs up the web root and nginx site config to
`/root/portfolio-backups/` (keeping the newest 3), uploads the new build beside
the live one, carries over files that are not in git (the private
`gala/*.jpg` images and the original `assets/brand/*` logo files), swaps the folders,
and checks `/version.txt` answers with the new commit. nginx is never
restarted, and the stats service is not touched. It prints an undo command
after every deploy that made a backup.

`/version.txt` on the live site always shows which commit and PR are deployed.

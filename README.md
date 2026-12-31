# Mike Lambert — Project Portfolio

Source for my public project portfolio at
[projects.waffle-cloud.com](https://projects.waffle-cloud.com/).

The site presents selected software, automation, infrastructure, and client
web projects through concise case studies. It is designed as a static,
self-hosted site and is served from my own infrastructure through Nginx.

## Featured work

- **Mariah Films** — photography and video business website with inquiry
  automation and a private dashboard
- **Gala Productions** — responsive WordPress client build translated from a
  supplied wireframe
- **Known State** — business expense, receipt, and sales workflow automation
- **Job Watch** — job-search ingestion, scoring, and application tracking
- **HomeLedger** — household cash-flow and bill-cycle planning

The production applications are private because they contain personal or
business data. Known State has a public demonstration linked from the live
portfolio.

## Technology

- React 19
- TypeScript
- Next.js-compatible Vinext runtime
- Vite
- Responsive CSS
- Static self-host export
- Nginx

## Local development

Node.js 22.13 or newer is required.

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
```

## Self-hosted export

The self-host export produces a static directory that can be served directly
by Nginx:

```bash
npm run export:selfhost
```

The generated site is written to `selfhost-dist/`. See
[`deploy/SELF_HOSTING.md`](deploy/SELF_HOSTING.md) for the Nginx deployment
layout.

## Deploying

Changes land through pull requests. After a PR is merged, it goes live with
`bash deploy/deploy-portfolio.sh <PR number> --dry-run`, then the same command
without `--dry-run`. See
[`deploy/SELF_HOSTING.md`](deploy/SELF_HOSTING.md#updating-the-live-site) for
setup.

## Client-owned assets

The Gala Productions wireframe and completed-site comparison images are not
included in this public repository. See
[`public/gala/README.md`](public/gala/README.md) for the expected private asset
names.

The Mariah Films screenshots in `public/mariah/` show public pages. The work in
them belongs to Mariah Films and is not covered by the MIT License.

## Repository scope

This repository contains only the portfolio frontend and deployment tooling.
It does not contain:

- source code for the featured private applications
- credentials or API keys
- Cloudflare tunnel configuration
- internal hostnames or IP addresses
- production data

## License

Released under the [MIT License](LICENSE).

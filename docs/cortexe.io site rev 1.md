# cortexe.io site: build and deploy note

Rev 1 · 2026-12-01 · Cortexe · Mode ~HS

## What is live

| Item | Value |
|---|---|
| URL | https://cortexe.io (www redirects to apex) |
| Pages | `/` homepage "Lenses for insight", `/tufte/` homage to Edward Tufte |
| Worker | `cortexe-home` (Cloudflare account cloudflare@yuqa.net) |
| Routing | Worker routes `cortexe.io/*` and `www.cortexe.io/*` on zone `cortexe.io` |
| Old origin | The apex A record (184.72.229.176) was kept; the routes sit in front of it. Delete the routes to fall back. |
| claude.ai copy | https://claude.ai/artifact/PNpQRTnndrivQ3nPWarngG |

## Repo layout

| Path | What |
|---|---|
| `site/index.html` | Homepage: annotated wordmark, six linked small multiples, subdomain atlas, task finder, cortex/exe section |
| `site/tufte/index.html` | Homage: data-ink demo, sparklines, small multiples, six principles, Minard, vocabulary |
| `site/menu.js` | Shared menu. The one list of subdomains: add a new one here |
| `scripts/bundle.py` | Gzips and inlines `site/` into `worker/worker.js` |
| `worker/template.js` | Worker logic: routing, gzip, security headers |
| `wrangler.toml` | Worker name and routes |

Subdomains (canvas, cad, scope, showcase, transport) live in their own Hŷprworkx repos.

## Updating

1. Edit files in `site/`.
2. `python3 scripts/bundle.py`
3. `npx wrangler deploy` (or connect the repo to Cloudflare Workers Builds with build command `python3 scripts/bundle.py`).

## Next steps

- Connect the repo to Workers Builds so a push deploys.
- Check the scope.cortexe.io description on the homepage (written as a placeholder).
- Decide what to do with the old apex origin at 184.72.229.176.

## Appendix A: Revision control

| Rev | Date | Mode | Change |
|---|---|---|---|
| 1 | 2026-12-01 | ~HS | First build: homepage, /tufte, shared menu incl. cad; deployed as Worker `cortexe-home`; pushed to asterysk/cortexeio |

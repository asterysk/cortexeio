# cortexe.io site: build and deploy note

Rev 8 · 2026-12-24 · Cortexe · Mode ~HS

## What is live

| Item | Value |
|---|---|
| URL | https://cortexe.io (www redirects to apex) |
| Pages | `/` homepage "Lenses for insight", `/tufte/` homage to Edward Tufte, `/ratios/` ways to show a ratio of two numbers |
| Worker | `cortexe-home` (Cloudflare account cloudflare@yuqa.net) |
| Routing | Worker routes `cortexe.io/*` and `www.cortexe.io/*` on zone `cortexe.io` |
| Builds | Workers Builds trigger `Deploy main` (uuid `766be59f-ff8d-433c-982e-136aab458a8e`) from asterysk/cortexeio; build `python3 scripts/bundle.py`, deploy `npx wrangler deploy`; `*.md` and `docs/` changes do not build |
| Old origin | The apex A record (184.72.229.176) was kept; the routes sit in front of it. Delete the routes to fall back. |
| claude.ai copy | https://claude.ai/artifact/PNpQRTnndrivQ3nPWarngG |

## Shared menu on every subdomain

`https://cortexe.io/menu.js` is the one menu for cortexe.io and all subdomains. It adds itself to the top of each page, links home, and marks the current site. It will not draw twice on one page.

| Subdomain | Worker behind it | How the menu gets in |
|---|---|---|
| canvas | `hyprcanvas-views` | Wrapper module `cx-wrap.js` added to the Worker (main module), original `worker.js` imported |
| transport | `transport-atlas` | Same wrapper module |
| showcase | `electricity-showcase` | Custom domain moved to `cortexe-menu-proxy` (service binding to the original) |
| scope | `hyperscope-views` | Same proxy |
| cad | `hyprcad-views` | Same proxy |
| constructors | `hyprconstructors` | Same proxy |
| dates | `hyprdates` | Script tag in its own page source (repo hyworkx/dates): no wrapper or proxy |
| globe | `hyprglobe` | Script tag in its own page source (repo hyworkx/globe): no wrapper or proxy |

- Proxy code: `worker/menu-proxy.js`. It passes the request to the original Worker and adds `<script src="https://cortexe.io/menu.js">` to HTML pages.
- The assets-only Workers also received an unused `cx-wrap.js` script (their assets are served directly, so it never runs). Harmless.

### Keep it working

- **canvas and transport:** a redeploy that uploads only `worker.js` removes the wrapper. Either keep `cx-wrap.js` as main module, or add the script tag to the page source in the hYprworkx repo.
- **Proxy subdomains:** if a wrangler config re-claims the custom domain for the original Worker, the menu disappears. Point the domain back at `cortexe-menu-proxy`, or add the script tag to the page source.
- **Long-term fix:** each subdomain repo puts this line just after `<body>`:
  `<script src="https://cortexe.io/menu.js" data-base="https://cortexe.io/" defer></script>`
  Then the wrappers and proxy can be removed.
- **New subdomain:** add it to `subs` in `site/menu.js`, and to the homepage atlas in `site/index.html`.

## Repo layout

| Path | What |
|---|---|
| `site/index.html` | Homepage: annotated wordmark, six linked small multiples, subdomain atlas, task finder, cortex/exe section |
| `site/tufte/index.html` | Homage: data-ink demo, sparklines, small multiples, six principles, Minard, vocabulary |
| `site/ratios/index.html` | Ratios page: layout, number bar at the end of the page, filters, motion and sound |
| `site/ratios/views.js` | One renderer per view, `V.<id>`; `ANIM.<id>` for the moving ones |
| `site/ratios/catalogue.json` | The list of views and families, plus the revision shown on the page |
| `site/menu.js` | Shared menu for cortexe.io and every subdomain |
| `scripts/bundle.py` | Gzips and inlines `site/` into `worker/worker.js` |
| `worker/template.js` | `cortexe-home` logic: routing, gzip, security headers |
| `worker/menu-proxy.js` | `cortexe-menu-proxy` code |
| `wrangler.toml` | `cortexe-home` name and routes |

Subdomain content lives in its own Hŷprworkx repos.

## Updating

1. Edit files in `site/` on a branch and open a PR.
2. Merge to `main`: Workers Builds bundles and deploys by itself.

### Adding a ratio view

1. Add a line to `site/ratios/catalogue.json` and raise `revision` and `revised`
2. Add `V.<id>` with the same id to `site/ratios/views.js`

A link such as `https://cortexe.io/ratios/?a=3&b=2` opens the page on that pair

## Next steps

- Add the menu script tag to each subdomain repo, then retire the wrappers and proxy.
- Check the scope.cortexe.io description on the homepage (written as a placeholder).
- Decide what to do with the old apex origin at 184.72.229.176.

## Appendix A: Revision control

| Rev | Date | Mode | Change |
|---|---|---|---|
| 1 | 2026-12-01 | ~HS | First build: homepage, /tufte, shared menu incl. cad; deployed as Worker `cortexe-home`; pushed to asterysk/cortexeio |
| 2 | 2026-12-01 | ~HS | Menu now shows on all six subdomains (wrapper on canvas and transport, `cortexe-menu-proxy` on showcase, scope, cad, constructors); constructors added to menu and homepage; double-draw guard; checked live with rendered pages |
| 3 | 2026-12-21 | ~HS | dates.cortexe.io added to menu, atlas and task finder; repo connected to Workers Builds (first build succeeded, live menu.js checked) |
| 4 | 2026-12-22 | ~HS | globe.cortexe.io added to menu, atlas and task finder ("Skin a sphere") |
| 5 | 2026-12-24 | ~HS | New page `/ratios/`: 109 views in 12 families; added to menu, atlas and task finder ("Weigh two numbers"); `/ratios` redirects to `/ratios/` |
| 6 | 2026-12-24 | ~HS | `/ratios/` rev 2: number bar no longer locked to the screen, it sits at the end of the page |
| 7 | 2026-12-24 | ~HS | `/ratios/` rev 3: money and exchange rates section (12 views), daily rate fetched in the browser from open.er-api.com. Moving to ratios.cortexe.io next (repo hyworkx/ratios) |
| 8 | 2026-12-24 | ~HS | `/ratios/` rev 4: two more sections, "The unit one" (radian, steradian, Mach and others) and "Same value, two numbers" (conversions); now 157 views in 15 families |

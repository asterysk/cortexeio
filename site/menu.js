/* cortexe.io shared menu — one list for every page, on cortexe.io and on every subdomain.
   Add a subdomain here once. Subdomain Workers load this file from https://cortexe.io/menu.js. */
if (!document.getElementById('cxmenu')) {
  const me = document.currentScript;
  const base = me.dataset.base || '';
  const host = location.hostname;
  const onSub = host !== 'cortexe.io' && host !== 'www.cortexe.io' && host.endsWith('cortexe.io');
  const here = document.body.dataset.page || (onSub ? host.split('.')[0] : 'home');
  const subs = [
    ['canvas', 'https://canvas.cortexe.io', 'Canvases for flows, systems and simulations'],
    ['cad', 'https://cad.cortexe.io', 'Interfaces of 2D and 3D modelling programs'],
    ['constructors', 'https://constructors.cortexe.io', 'Every modular way to build things'],
    ['dates', 'https://dates.cortexe.io', 'Every way to show a date and a date range'],
    ['globe', 'https://globe.cortexe.io', 'Every way to skin a globe'],
    ['orb', 'https://orb.cortexe.io', 'Every way to tile the EVRI orb'],
    ['scope', 'https://scope.cortexe.io', 'The catalogue of views'],
    ['showcase', 'https://showcase.cortexe.io', 'One topic through every tool'],
    ['transport', 'https://transport.cortexe.io', 'The transport depiction atlas']
  ];
  const css = `
#cxmenu{--cx-bg:light-dark(#fffff8,#141413);--cx-ink:light-dark(#111,#e9e7df);--cx-muted:light-dark(#6b6b66,#9d9b93);
 --cx-rule:light-dark(#d9d8cf,#33322e);--cx-accent:light-dark(#b00000,#ff6a5c);
 color-scheme:light dark;box-sizing:border-box;position:sticky;top:0;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 22px;
 margin:0;padding:6px max(5vw,16px);background:var(--cx-bg);color:var(--cx-ink);border-bottom:1px solid var(--cx-rule);
 font:17px/1.2 'Crimson Pro',Palatino,'Palatino Linotype','Book Antiqua',Georgia,serif;text-align:left}
:root[data-theme=light] #cxmenu{color-scheme:light}:root[data-theme=dark] #cxmenu{color-scheme:dark}
#cxmenu.sub{position:relative}
#cxmenu *{box-sizing:border-box;font:inherit;letter-spacing:normal;text-transform:none}
#cxmenu .mark{font-size:22px;font-weight:600;color:var(--cx-ink);text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
#cxmenu .mark span{color:var(--cx-accent)}
#cxmenu ul{display:flex;flex-wrap:wrap;gap:2px 4px;margin:0;padding:0;list-style:none}
#cxmenu li{margin:0;padding:0;list-style:none}
#cxmenu li a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:var(--cx-ink);background:none;
 text-decoration:none;border-bottom:2px solid transparent}
#cxmenu li a:hover,#cxmenu li a:focus-visible{border-bottom-color:var(--cx-ink);outline:none}
#cxmenu a:focus-visible{outline:2px solid var(--cx-accent);outline-offset:2px}
#cxmenu li a[aria-current]{border-bottom-color:var(--cx-accent)}
#cxmenu li a small{color:var(--cx-muted);font-size:13px;margin-left:2px}
#cxmenu li.sep{width:1px;background:var(--cx-rule);margin:10px 6px}
@media(max-width:600px){#cxmenu li a small{display:none}}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  let nav = document.getElementById('menu');
  if (!nav) { nav = document.createElement('nav'); document.body.prepend(nav); }
  nav.id = 'cxmenu';
  if (onSub) nav.classList.add('sub');
  nav.setAttribute('aria-label', 'cortexe sites');
  const cur = n => (n === here ? ' aria-current="page"' : '');
  nav.innerHTML =
    `<a class="mark" href="${base}index.html" title="cortexe home · cortex + exe">cort<span>exe</span></a><ul>` +
    subs.map(([n, u, t]) => `<li><a href="${u}" title="${t}"${cur(n)}>${n}<small>.cortexe.io</small></a></li>`).join('') +
    `<li class="sep" aria-hidden="true"></li>` +
    `<li><a href="${base}ratios/index.html" title="Every way to show a ratio of two numbers"${cur('ratios')}>/ratios</a></li>` +
    `<li><a href="${base}tufte/index.html"${cur('tufte')}>/tufte</a></li></ul>`;
}

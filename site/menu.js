/* cortexe.io shared menu — one list for every page. Add a subdomain here once. */
{
  const me = document.currentScript;
  const base = me.dataset.base || '';
  const here = document.body.dataset.page || 'home';
  const subs = [
    ['canvas', 'https://canvas.cortexe.io', 'Canvases for flows, systems and simulations'],
    ['cad', 'https://cad.cortexe.io', 'Interfaces of 2D and 3D modelling programs'],
    ['scope', 'https://scope.cortexe.io', 'The catalogue of views'],
    ['showcase', 'https://showcase.cortexe.io', 'One topic through every tool'],
    ['transport', 'https://transport.cortexe.io', 'The transport depiction atlas']
  ];
  const css = `
#menu{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 22px;
 padding:12px max(5vw,16px);background:var(--bg);border-bottom:1px solid var(--rule)}
#menu .mark{font:600 22px/1 var(--serif);color:var(--ink);text-decoration:none;letter-spacing:.01em}
#menu .mark span{color:var(--accent)}
#menu ul{display:flex;flex-wrap:wrap;gap:2px 4px;margin:0;padding:0;list-style:none}
#menu li a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:var(--ink);
 text-decoration:none;font:17px/1 var(--serif);border-bottom:2px solid transparent}
#menu li a:hover,#menu li a:focus-visible{border-bottom-color:var(--ink)}
#menu li a[aria-current]{border-bottom-color:var(--accent)}
#menu li a small{color:var(--muted);font-size:13px;margin-left:2px}
#menu li.sep{width:1px;background:var(--rule);margin:10px 6px}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  const nav = document.getElementById('menu');
  nav.setAttribute('aria-label', 'cortexe sites');
  nav.innerHTML =
    `<a class="mark" href="${base}index.html" title="cortex + exe">cort<span>exe</span></a><ul>` +
    subs.map(([n, u, t]) => `<li><a href="${u}" title="${t}">${n}<small>.cortexe.io</small></a></li>`).join('') +
    `<li class="sep" aria-hidden="true"></li>` +
    `<li><a href="${base}tufte/index.html"${here === 'tufte' ? ' aria-current="page"' : ''}>/tufte</a></li></ul>`;
}

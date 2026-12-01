// cortexe-menu-proxy — sits on the custom domains of the assets-only subdomain Workers
// (showcase, scope, cad, constructors), passes each request to the original Worker
// through a service binding, and adds the shared cortexe.io menu to every HTML page.
// Service bindings: SHOWCASE → electricity-showcase, SCOPE → hyperscope-views,
// CAD → hyprcad-views, CONSTRUCTORS → hyprconstructors.
const TAG = '<script src="https://cortexe.io/menu.js" data-base="https://cortexe.io/" defer></script>';
const UP = {
  'showcase.cortexe.io': 'SHOWCASE',
  'scope.cortexe.io': 'SCOPE',
  'cad.cortexe.io': 'CAD',
  'constructors.cortexe.io': 'CONSTRUCTORS'
};

async function cxWrap(r) {
  const ct = r.headers.get('content-type') || '';
  if (!ct.includes('text/html')) return r;
  const h = new Headers(r.headers);
  let body = r.body;
  if (body && /gzip/.test(h.get('content-encoding') || '')) {
    body = body.pipeThrough(new DecompressionStream('gzip'));
    h.delete('content-encoding');
  }
  h.delete('content-length');
  h.delete('etag');
  const csp = h.get('content-security-policy');
  if (csp && /script-src/.test(csp))
    h.set('content-security-policy', csp.replace(/script-src([^;]*)/, (m, a) => 'script-src' + a + ' https://cortexe.io'));
  return new HTMLRewriter()
    .on('body', { element(e) { e.prepend(TAG, { html: true }); } })
    .transform(new Response(body, { status: r.status, statusText: r.statusText, headers: h }));
}

export default {
  async fetch(req, env) {
    const b = UP[new URL(req.url).hostname];
    if (!b) return new Response('Not found', { status: 404 });
    return cxWrap(await env[b].fetch(req));
  }
};

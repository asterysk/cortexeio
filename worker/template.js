const H={'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','x-frame-options':'SAMEORIGIN','permissions-policy':'camera=(), microphone=(), geolocation=()'};
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
export default{async fetch(req){const u=new URL(req.url);
if(u.hostname==='www.cortexe.io'){u.hostname='cortexe.io';return Response.redirect(u.toString(),301)}
let p=u.pathname;if(p==='/tufte')return Response.redirect(u.origin+'/tufte/',301);
if(p==='/ratios'||p.startsWith('/ratios/'))return Response.redirect('https://ratios.cortexe.io/'+u.search,301);
if(p==='/')p='/index.html';if(p.endsWith('/'))p+='index.html';
const f=F[p];if(!f)return new Response('Not found',{status:404,headers:{'content-type':'text/plain'}});
const h=new Headers({...H,'content-type':f[1],'cache-control':'public, max-age=300','vary':'accept-encoding'});
const b=bytes(f[0]);
if((req.headers.get('accept-encoding')||'').includes('gzip')){h.set('content-encoding','gzip');return new Response(b,{headers:h,encodeBody:'manual'})}
return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')),{headers:h})}};

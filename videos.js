/* Videos de Mau (cuenta pública de TikTok, @minimalcrea). En la página corre un tramo corto y sin sonido; al tocar se abre el original con sonido. */
self.Videos=(()=>{
  const V=[
    {id:'7556284955974831372',t:'Mueble de guardado',de:['proyectos','mueble-de-guardado']},
    {id:'7703715370976202004',t:'Antes y después',de:['proyectos']},
    {id:'7710401595887914261',t:'Roble y negro',de:['proyectos']},
    {id:'7709417968223948053',t:'Guardado y divisor',de:['proyectos','mueble-de-guardado','divisor-de-balcones-jardin-vertical']},
    {id:'7703745884374207764',t:'Guardado, todo negro',de:['proyectos','mueble-de-guardado']},
    {id:'7688103060840795413',t:'Un repaso de proyectos',de:['proyectos','muebles-a-medida']}];
  const url=id=>'https://www.tiktok.com/@minimalcrea/video/'+id,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.addEventListener('click',e=>{const a=e.target.closest('.vid');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||!self.HTMLDialogElement)return;e.preventDefault();
    const d=document.createElement('dialog');d.className='cine';d.setAttribute('aria-label','Video: '+a.dataset.t);
    d.innerHTML=`<iframe src="https://www.tiktok.com/player/v1/${a.dataset.id}?autoplay=1&rel=0" title="${a.dataset.t}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><div><a href="${url(a.dataset.id)}">Verlo en TikTok</a><button type="button" class="boton" autofocus>Cerrar</button></div>`;
    document.body.append(d);d.addEventListener('close',()=>{d.remove();a.focus()});d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()});d.showModal();d.querySelector("button").focus()});
  /* Corren solo los que se ven. Fuera de pantalla se pausan, para no gastar batería ni datos */
  if(!quieto){const o=new IntersectionObserver(L=>L.forEach(x=>{const v=x.target;if(x.isIntersecting){v.muted=true;v.play().then(()=>v.closest('.vid,.pan')?.classList.add('corre')).catch(()=>{})}else v.pause()}),{threshold:.35}),busca=()=>document.querySelectorAll('video[data-solo]:not([data-o])').forEach(v=>{v.dataset.o='';o.observe(v)});
    addEventListener('DOMContentLoaded',()=>{busca();new MutationObserver(busca).observe(document.querySelector('main')||document.body,{childList:true,subtree:true})})}
  return de=>{const L=V.filter(v=>v.de.includes(de));return L.length?`<div class="vids" data-carrusel="auto" tabindex="0" role="group" aria-label="Videos">${L.map(v=>`<a class="vid" href="${url(v.id)}" data-id="${v.id}" data-t="${v.t}"><video data-solo muted loop playsinline preload="none" poster="v/${v.id}.webp" src="v/${v.id}.mp4" aria-hidden="true" tabindex="-1"></video><span class="vt"><b>${v.t}</b><small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/></svg>Ver con sonido</small></span></a>`).join('')}</div>`:''}})();

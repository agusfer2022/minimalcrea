/* Videos de Mau (cuenta pública de TikTok, @minimalcrea). La tapa es una foto liviana: el reproductor se carga recién al tocar. */
self.Videos=(()=>{
  const V=[
    {id:'7703715370976202004',t:'Antes y después',de:['proyectos']},
    {id:'7556284955974831372',t:'Mueble de guardado',de:['proyectos','mueble-de-guardado']},
    {id:'7688103060840795413',t:'Un repaso de proyectos',de:['proyectos','muebles-a-medida']},
    {id:'7709417968223948053',t:'Guardado y divisor',de:['proyectos','mueble-de-guardado','divisor-de-balcones-jardin-vertical']},
    {id:'7703745884374207764',t:'Guardado, todo negro',de:['proyectos','mueble-de-guardado']},
    {id:'7710401595887914261',t:'Roble y negro',de:['proyectos']}];
  const url=id=>'https://www.tiktok.com/@minimalcrea/video/'+id;
  document.addEventListener('click',e=>{const a=e.target.closest('.vid');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||!self.HTMLDialogElement)return;e.preventDefault();
    const d=document.createElement('dialog');d.className='cine';d.setAttribute('aria-label','Video: '+a.dataset.t);
    d.innerHTML=`<iframe src="https://www.tiktok.com/player/v1/${a.dataset.id}?autoplay=1&rel=0" title="${a.dataset.t}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><div><a href="${url(a.dataset.id)}">Verlo en TikTok</a><button type="button" class="boton" autofocus>Cerrar</button></div>`;
    document.body.append(d);d.addEventListener('close',()=>{d.remove();a.focus()});d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()});d.showModal();d.querySelector("button").focus()});
  /* Devuelve la tira de tapas para una página o producto, o nada si no hay videos */
  return de=>{const L=V.filter(v=>v.de.includes(de));return L.length?`<div class="vids" tabindex="0" role="group" aria-label="Videos">${L.map(v=>`<a class="vid" href="${url(v.id)}" data-id="${v.id}" data-t="${v.t}"><img src="f/video-${v.id}.webp" alt="" loading="lazy" width="432" height="768"><i aria-hidden="true"></i><b>${v.t}</b></a>`).join('')}</div>`:''}})();

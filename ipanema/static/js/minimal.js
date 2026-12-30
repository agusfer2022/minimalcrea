/* Portada: el botón abre el dibujo y la foto a la vez. Al bajar se abre sola, salvo que la persona ya lo haya usado. */
document.querySelectorAll('[data-mc-portada]:not([data-lista])').forEach(p=>{
  p.dataset.lista='';
  const b=p.querySelector('[data-abrir]');let mano=false;
  const pon=v=>{p.classList.toggle('mc-op',v);b.textContent=v?b.dataset.cerrar:b.dataset.abrir;b.setAttribute('aria-pressed',v)};
  b.hidden=false;
  b.addEventListener('click',()=>{mano=true;pon(!p.classList.contains('mc-op'))});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  addEventListener('scroll',()=>{if(!mano)pon(scrollY>70)},{passive:true});
});

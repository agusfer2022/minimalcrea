/* Movimiento compartido. Si este archivo falla, el sitio funciona igual, sin animar. */
self.Mov=(()=>{
  const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,ms=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n))||0;
  const visto=new WeakSet();
  /* Avisa solo cuando algo ENTRA: lo que ya estaba a la vista al empezar se deja como está */
  const alEntrar=(els,hacer,margen='0px')=>{const antes=new WeakSet(),o=new IntersectionObserver(L=>L.forEach(x=>{if(!x.isIntersecting){antes.add(x.target);return}o.unobserve(x.target);if(antes.has(x.target))hacer(x.target)}),{rootMargin:margen});els.forEach(e=>o.observe(e))};
  const fotos=(raiz=document)=>{if(quieto()||self.Esc)return;const L=[...raiz.querySelectorAll('main img')].filter(i=>!visto.has(i)&&!i.closest('.pu,.tir,.min,.port,.cmp,[data-listones],.base'));L.forEach(i=>visto.add(i));
    alEntrar(L,i=>{const ve=()=>i.animate([{opacity:0},{opacity:1}],{duration:ms('--viaje'),easing:'ease-out'});i.complete?ve():i.addEventListener('load',ve,{once:true})})};
  const listones=()=>{if(quieto())return;document.querySelectorAll('[data-listones]').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)return;
    const s=document.createElement('span');s.className='listones';s.setAttribute('aria-hidden','true');s.innerHTML=Array.from({length:14},(_,i)=>`<i style="--n:${i}"></i>`).join('');e.append(s);
    s.lastChild.addEventListener('animationend',()=>s.remove());alEntrar([e],()=>s.classList.add('va'),'0px 0px -25% 0px')})};
  /* Rutas por #nombre: la foto continúa y, al volver, la lista queda donde estaba */
  const rutas=dibuja=>{let clic=null,actual=location.hash,quietoYa=false;const pos={};history.scrollRestoration='manual';
    document.addEventListener('click',e=>{clic=e.target.closest('a[href^="#"]')},true);
    addEventListener('scroll',()=>{if(!quietoYa)pos[actual]=scrollY},{passive:true});
    addEventListener('hashchange',()=>{const antes=actual,link=clic;clic=null;actual=location.hash;quietoYa=true;const y=link?0:pos[actual]||0;
      const main=document.querySelector('main'),grande=()=>main.querySelector('.tir img,.pu img');
      const sale=link?link.querySelector('.foto img'):grande();
      const pinta=()=>{dibuja(y);fotos();self.Esc?.(!link);return link?grande():[...main.querySelectorAll('.tarjeta')].find(a=>a.getAttribute('href')===antes)?.querySelector('.foto img')};
      const listo=()=>{quietoYa=false;pos[actual]=scrollY};
      /* Cambio de sección: telón. Filtros y preguntas del cotizador: sin telón, se usan seguido */
      const q=h=>/^#cotizar-\d$/.test(h)||h==='#cotizar'?+h.slice(9)||1:0;
      if(!sale&&link&&self.Esc?.cambia&&!link.matches('.chip,.vol')&&!q(antes)){const yo=location.hash;self.Esc.cambia(()=>{pinta();listo()},()=>location.hash===yo);return}
      if(!sale||quieto()||!document.startViewTransition||document.hidden){pinta();listo();const a=q(antes),b=q(location.hash);if(a&&b&&a!==b)self.Esc?.paso?.(main.querySelector('form,.fin-c'),b>a?1:-1);return}
      sale.style.viewTransitionName='foto';let entra;
      const t=document.startViewTransition(async()=>{sale.style.viewTransitionName='';entra=pinta();if(entra){entra.style.viewTransitionName='foto';await Promise.race([entra.decode().catch(()=>{}),new Promise(r=>setTimeout(r,120))])}});
      t.ready.catch(()=>{});t.finished.catch(()=>{}).then(()=>{if(entra)entra.style.viewTransitionName='';listo()})})};
  return{fotos,listones,rutas};
})();

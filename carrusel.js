/* Carrusel único del sitio: desliza con el dedo, avisa cuál está al centro, muestra el avance y puede pasar solo.
   <div data-carrusel="auto"> con hijos. Se detiene apenas la persona lo toca. */
self.Carrusel=(()=>{const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,hechos=new WeakSet();
const arma=R=>{if(hechos.has(R)||!R.children.length)return;hechos.add(R);const auto=R.dataset.carrusel==='auto'&&!quieto,L=[...R.children];let i=0,mano=false,ve=false,t,cuadro=0;
  const pie=document.createElement('div');pie.className='avance';pie.innerHTML=`<span aria-hidden="true"><i></i></span>${auto?'<button type="button" class="pausa" aria-pressed="false">Pausar</button>':''}<button type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg></button><button type="button" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`;R.after(pie);
  const B=[...pie.querySelectorAll('button[aria-label]')],pa=pie.querySelector('.pausa'),bar=pie.querySelector('i'),tope=()=>R.scrollWidth-R.clientWidth;
  const mide=()=>{cuadro=0;const m=tope(),c=R.getBoundingClientRect(),x0=c.left+c.width/2,D=L.map(e=>{const r=e.getBoundingClientRect();return(r.left+r.width/2-x0)/r.width});i=R.scrollLeft<8?0:R.scrollLeft>m-8?L.length-1:D.reduce((a,d,k)=>Math.abs(d)<Math.abs(D[a])?k:a,0);
    L.forEach((e,k)=>{e.classList.toggle('al',k===i);e.style.setProperty('--d',Math.max(-1,Math.min(1,D[k])).toFixed(3))});pie.hidden=m<8;const a=R.clientWidth/R.scrollWidth;bar.style.transform=`translateX(${m>0?R.scrollLeft/m*(1-a)*100:0}%) scaleX(${a})`;B[0].disabled=R.scrollLeft<8;B[1].disabled=R.scrollLeft>m-8};
  const pide=()=>{cuadro||=requestAnimationFrame(mide)};
  const va=k=>{const e=L[k],m=tope();R.scrollTo({left:k===0?0:Math.min(m,e.offsetLeft-R.offsetLeft-(R.clientWidth-e.offsetWidth)/2),behavior:quieto?'auto':'smooth'})};
  const sigue=()=>{clearInterval(t);if(auto&&ve&&!mano)t=setInterval(()=>{if(!document.hidden)R.scrollLeft>tope()-8?va(0):va(Math.min(L.length-1,i+1))},4200)};
  const para=()=>{if(mano)return;mano=true;clearInterval(t);if(pa){pa.textContent='Seguir';pa.setAttribute('aria-pressed','true')}};
  ['pointerdown','keydown','focusin'].forEach(n=>R.addEventListener(n,para));R.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))para()},{passive:true});
  pa?.addEventListener('click',()=>{if(mano){mano=false;pa.textContent='Pausar';pa.setAttribute('aria-pressed','false');sigue()}else para()});
  B.forEach((b,k)=>b.addEventListener('click',()=>{para();const paso=L[1]?L[1].offsetLeft-L[0].offsetLeft:R.clientWidth;R.scrollBy({left:(k?1:-1)*paso*Math.max(1,Math.floor(R.clientWidth/paso)-1),behavior:quieto?'auto':'smooth'})}));
  R.addEventListener('scroll',pide,{passive:true});new ResizeObserver(pide).observe(R);new IntersectionObserver(e=>{ve=e[0].isIntersecting;sigue()},{threshold:.4}).observe(R);mide()};
const todo=()=>document.querySelectorAll('[data-carrusel]').forEach(R=>R.querySelector('.base')||arma(R));addEventListener('DOMContentLoaded',()=>{todo();new MutationObserver(todo).observe(document.querySelector('main')||document.body,{childList:true,subtree:true})});return todo})();

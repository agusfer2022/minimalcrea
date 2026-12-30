/* Secciones de Minimalcrea. Todo funciona sin las animaciones: minimal-escenas.js se suma después, si puede. */
if(!self.mcListo){self.mcListo=true;
const datos=document.currentScript.dataset.mcJs;
self.mcDibujo=(()=>{/* Dibuja un mueble en elevación, a escala: 1 unidad = 1 cm.
   dibujo({tipo:'guardado', ancho:102, alto:190}, {persona:true, cotas:true}) devuelve un SVG como texto.
   Tipos: divisor, guardado, baulera, banqueta, arrime, mesa, barra, set, nido, cerramiento. Se suman más en TIPOS. */
const hierro=(x,y,w,h)=>`<rect class="hierro" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const madera=(x,y,w,h)=>`<rect class="madera" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
/* Listones con ancho parejo: cambia la cantidad, no el ancho */
const verticales=(x,y,w,h,paso=9.8)=>{const n=Math.max(1,Math.round(w/paso)),p=w/n;return Array.from({length:n},(_,i)=>madera(x+i*p,y,p-1.2,h)).join('')};
const horizontales=(w,h,paso=9.2)=>{const n=Math.max(1,Math.round(h/paso)),p=h/n;return Array.from({length:n},(_,i)=>madera(0,i*p,w,p-2.7)).join('')};
const TIPOS={
  divisor:(a,h)=>horizontales(a,h),
  guardado:(a,h)=>hierro(0,0,a,h)+verticales(0,0,a*.86,h),
  baulera:(a,h)=>hierro(0,4,a,h-4)+madera(0,0,a,4)+verticales(3,7,a*.56,h-10),
  banqueta:(a,h)=>madera(0,0,a,3)+hierro(0,3,2,h-3)+hierro(a-2,3,2,h-3)+hierro(0,h-20,a,2)+hierro(0,h-2,a,2),
  arrime:(a,h)=>hierro(0,0,a,3)+hierro(0,0,2,h)+hierro(0,h-2,a,2),
  mesa:(a,h)=>hierro(0,0,a,3)+hierro(0,0,2,h)+hierro(a-2,0,2,h)+hierro(0,h-2,a,2),
  /* La baranda es solo referencia: por eso va en línea fina y sin cota de alto */
  barra:(a,h)=>`<path class="linea" opacity=".35" d="M0 8h${a}${Array.from({length:Math.floor(a/12)+1},(_,i)=>`M${Math.min(a-.5,i*12+.5)} 8V${h}`).join('')}"/>`+madera(0,-8,a,8)+madera(0,1,a,3)+hierro(8,4,2,20)+hierro(a-10,4,2,20),
  set:(a,h)=>TIPOS.barra(a,h)+[a*.27-15,a*.73-15].map(x=>`<g transform="translate(${x} ${h-75})">${TIPOS.banqueta(30,75)}</g>`).join(''),
  nido:(a,h)=>TIPOS.mesa(a,h)+`<g transform="translate(5 ${h-40})">${TIPOS.mesa(40,40)}</g>`,
  cerramiento:(a,h)=>horizontales(a,h)+Array.from({length:Math.ceil(a/150)+1},(_,i,n=Math.ceil(a/150))=>hierro(i*(a-4)/n,0,4,h)).join('')
};
const PERSONA='<path class="linea" d="M23 1a10 11 0 1 0 .1 0zM18 22v5Q3 29 2 43L0 83l6 2 5-32v36l-2 81h11l3-68 3 68h11l-2-81V53l5 32 6-2-2-40q-1-14-16-16v-5"/>';
function dibujo({tipo,ancho,alto,nombre='Mueble'},{persona=false,cotas=false,lienzo=ancho,cotaAlto=true,espacio=0}={}){
  if(!TIPOS[tipo])throw new Error('Tipo de dibujo desconocido: '+tipo);
  const px=persona?74:0,izq=cotas&&!persona?26:0,arr=cotas?26:0,techo=Math.max(alto,persona?170:0);
  const W=px+izq+lienzo+(cotas?14:0),H=techo+arr,y=H-alto,x=px+izq;
  return `<svg class="dibujo" style="--w:${W}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${nombre}, ${ancho} cm de ancho${cotaAlto?` por ${alto} de alto`:''}${persona?', junto a una persona de 1,70 m':''}">`+
    (persona?`<g transform="translate(0 ${H-170})">${PERSONA}</g>`:'')+
    (espacio?`<rect class="espacio" x="${x}" y="0" width="${espacio}" height="${H}"/>`:'')+
    `<g transform="translate(${x} ${y})">${TIPOS[tipo](ancho,alto)}</g>`+
    (cotas?`<path class="cota" d="M${x} ${y-9}h${ancho}M${x} ${y-14}v10M${x+ancho} ${y-14}v10${cotaAlto?`M${x-10} ${y}v${alto}M${x-15} ${y}h10`:''}"/><text x="${x+ancho/2}" y="${y-14}" text-anchor="middle">${ancho} cm</text>${cotaAlto?`<text transform="translate(${x-14} ${y+alto/2}) rotate(-90)" text-anchor="middle">${alto} cm</text>`:''}`:'')+'</svg>';
}
/* Vista desde arriba: ancho por profundidad */
const planta=({ancho,profundidad,nombre='Mueble'})=>`<svg class="dibujo" viewBox="0 0 ${ancho+34} ${profundidad+26}" role="img" aria-label="${nombre} visto desde arriba: ${ancho} cm de ancho por ${profundidad} de profundidad"><rect class="madera" x="26" y="24" width="${ancho}" height="${profundidad}"/><path class="cota" d="M26 15h${ancho}M26 10v10M${26+ancho} 10v10M16 24v${profundidad}M11 24h10M11 ${24+profundidad}h10"/><text x="${26+ancho/2}" y="9" text-anchor="middle">${ancho} cm</text><text transform="translate(11 ${24+profundidad/2}) rotate(-90)" text-anchor="middle">${profundidad} cm</text></svg>`;
return Object.assign(dibujo,{TIPOS,PERSONA})})();
const T=(q,r=document)=>[...r.querySelectorAll(q)];
const HACER={
  /* El balcón que mirás se agranda. En el teléfono, el que queda adelante */
  portada(p){const B=p.querySelector('.mc-bals'),L=[...B.children],pon=l=>L.forEach(x=>x.classList.toggle('mc-on',x===l));if(!L.length)return;pon(L[0]);
    L.forEach(l=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pon(l)});l.addEventListener('focusin',()=>pon(l))});
    B.addEventListener('scroll',()=>{const d=l=>Math.abs(l.getBoundingClientRect().left-B.getBoundingClientRect().left-20);pon(L.reduce((a,l)=>d(l)<d(a)?l:a))},{passive:true})},
  ofertas(p){const R=p.querySelector('.mc-riel'),F=T('[data-ir]',p),ve=()=>{const n=R.scrollWidth>R.clientWidth+8;F.forEach(b=>b.hidden=!n);F[0].disabled=R.scrollLeft<8;F[1].disabled=R.scrollLeft>R.scrollWidth-R.clientWidth-8};if(!R.firstElementChild)return;
    F.forEach(b=>b.addEventListener('click',()=>R.scrollBy({left:b.dataset.ir*(R.firstElementChild.offsetWidth+3)*2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));R.addEventListener('scroll',ve,{passive:true});addEventListener('resize',ve);ve()},
  divisor(p){const r=p.querySelector('input'),o=p.querySelector('output'),z=p.querySelector('.mc-z');
    const pinta=()=>{o.textContent=r.value+' cm';z.innerHTML=mcDibujo({tipo:'divisor',ancho:+r.value,alto:240,nombre:'Divisor'},{persona:true,cotas:true,lienzo:+r.max})};r.addEventListener('input',pinta);pinta()},
  puerta(p){const r=p.querySelector('input'),c=p.querySelector('.mc-c');r.addEventListener('input',()=>{const v=+r.value;c.style.setProperty('--p',v+'%');r.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')})},
  /* Cada proyecto se muestra con su #enlace, por CSS. Acá se suman la puerta, el foco y el título */
  proyectos(p){const titulo=document.title;
    T('.mc-obra',p).forEach(o=>{const f=o.querySelector('.mc-foto'),b=f.querySelector('button');b.hidden=false;b.addEventListener('click',()=>{const v=f.classList.toggle('mc-op');b.textContent=v?'Cerrar':'Abrir';b.setAttribute('aria-pressed',v)})});
    const ruta=foco=>{const h=location.hash.slice(1),o=T('.mc-obra',p).find(e=>e.id===h);T('.mc-pro',p).forEach(a=>a.hidden=!!o&&a.hash==='#'+h);document.title=o?o.querySelector('h1').textContent+' '+titulo:titulo;if(!foco)return;
      if(o)o.querySelector('h1').focus({preventScroll:true})};
    addEventListener('hashchange',()=>ruta(true));ruta(false);
    /* En el teléfono no hay mouse: cada proyecto se abre al pasar por el medio */
    if(matchMedia('(hover:none) and (prefers-reduced-motion:no-preference)').matches){const o=new IntersectionObserver(L=>L.forEach(x=>x.target.classList.toggle('mc-op',x.isIntersecting)),{rootMargin:'-45% 0px -45% 0px'});T('.mc-pro',p).forEach(a=>o.observe(a))}}};
/* Alto del encabezado de la tienda, para que nada quede tapado */
const cab=()=>{const h=document.querySelector('.js-header,header');if(h)document.documentElement.style.setProperty('--mc-cab',Math.min(150,h.offsetHeight)+'px')};cab();addEventListener('resize',cab);addEventListener('load',cab);
T('[data-mc]').forEach(p=>HACER[p.dataset.mc]?.(p));
/* Videos: el reproductor de TikTok se carga recién al tocar una tapa */
document.addEventListener('click',e=>{const a=e.target.closest('.mc-vid');if(!a||!/^\d+$/.test(a.dataset.id)||e.metaKey||e.ctrlKey||e.shiftKey||!self.HTMLDialogElement)return;e.preventDefault();
  const d=document.createElement('dialog');d.className='mc mc-cine';d.setAttribute('aria-label','Video: '+a.dataset.t);
  d.innerHTML='<iframe allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><div><a>Verlo en TikTok</a><button type="button" class="mc-boton">Cerrar</button></div>';
  const f=d.querySelector('iframe');f.title=a.dataset.t;f.src='https://www.tiktok.com/player/v1/'+a.dataset.id+'?autoplay=1&rel=0';d.querySelector('a').href=a.href;
  document.body.append(d);d.addEventListener('close',()=>{d.remove();a.focus()});d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()});d.showModal();d.querySelector('button').focus()});
/* Animaciones */
if(datos&&document.documentElement.classList.contains('mc-mov'))datos.split('|').reduce((p,u)=>p.then(()=>new Promise((si,no)=>{const s=document.createElement('script');s.src=u;s.onload=si;s.onerror=no;document.head.append(s)})),Promise.resolve()).catch(()=>{});
}

{
if(self.Videos)document.getElementById('vi').innerHTML=Videos('proyectos');self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: una foto por vez a todo el ancho, y la palabra acompaña. Pasa sola hasta que la persona la desliza o toca una rayita: desde ahí manda ella.
   También se detiene fuera de pantalla, con el menú abierto o con "reducir movimiento" */
{const H=$('port'),P=[...$('pans').children],W=[...$('rota').children],n=P.length,G=!matchMedia('(prefers-reduced-motion:reduce)').matches&&self.gsap;let k=0,ve=true,mano=false,t,tw=null,pu=[];
const im=i=>P[i].querySelector('img');
const lista=j=>{const f=im(j);if(!f||f.complete&&f.naturalWidth)return true;f.loading='eager';return false},otra=d=>(k+d+n)%n;
/* Un solo dibujo para el pase, sirve igual para el dedo y para el pase solo: q va de 0 (la foto a) a 1 (la foto j) y d es el lado */
const pose=(j,d,q)=>{const v=(100-q*100).toFixed(2)+'%';P.forEach((p,i)=>p.style.zIndex=i===j?2:i===k?1:0);P[j].style.clipPath=d>0?`inset(0 0 0 ${v})`:`inset(0 ${v} 0 0)`;
  P[k].style.transform=`translateX(${-d*q*12}%)`;const f=im(j);if(f)f.style.translate=`${(d*12*(1-q)).toFixed(2)}% 0`;
  W[j].classList.add('on');W[k].style.transform=`translateY(${-d*110*q}%)`;W[j].style.transform=`translateY(${d*110*(1-q)}%)`};
const limpia=()=>{P.forEach((p,i)=>{p.style.zIndex=i===k?1:0;p.style.clipPath=p.style.transform='';const f=im(i);if(f)f.style.translate=''});W.forEach((w,i)=>{w.classList.toggle('on',i===k);w.style.transform=''})};
const marca=j=>pu.forEach((b,i)=>i===j?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
const queda=j=>{k=j;limpia();marca(k)};
const ir=(j,d,desde=0,llega=true)=>{if(!G)return void(llega&&queda(j));const o={q:desde},f=im(j);if(!desde&&f)gsap.killTweensOf(f),gsap.set(f,{scale:1.1});if(llega)marca(j);
  tw=gsap.to(o,{q:llega?1:0,duration:desde?.7:1.2,ease:desde?'power3.out':'expo.inOut',onUpdate:()=>pose(j,d,o.q),onComplete:()=>{tw=null;if(llega){queda(j);if(f)gsap.to(f,{scale:1,duration:5.500,ease:'none'})}else limpia()}})};
const estado=()=>{clearInterval(t);if(G&&ve&&!mano&&!document.documentElement.classList.contains('menu'))t=setInterval(()=>{if(!document.hidden&&!tw&&lista(otra(1)))ir(otra(1),1)},5200)};
const toma=()=>{tw?.progress(1);if(mano)return;mano=true;estado();P.forEach((_,i)=>lista(i))};
limpia();if(G&&im(0))gsap.fromTo(im(0),{scale:1.1},{scale:1,duration:6,ease:'none'});
if(n>1){
  /* Rayitas para cambiar sin deslizar, con el dedo, el mouse o el teclado */
  const g=document.createElement('div');g.className='hpu';g.setAttribute('role','group');g.setAttribute('aria-label','Cambiar la foto de portada');g.innerHTML=W.map(()=>'<button type="button"><i></i></button>').join('')+'<span><button type="button" aria-label="Foto anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg></button><button type="button" aria-label="Foto siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></span>';H.querySelector('.ht').append(g);pu=[...g.children].slice(0,n);
  /* Flechas, solo en computadora: en el teléfono se desliza */
  g.querySelectorAll('span button').forEach((b,i)=>b.addEventListener('click',()=>{const d=i?1:-1;toma();ir(otra(d),d)}));
  pu.forEach((b,i)=>{b.setAttribute('aria-label',W[i].textContent.trim()||'Foto '+(i+1));b.addEventListener('click',()=>{toma();if(i!==k)ir(i,i>k?1:-1)})});marca(0);
  /* Deslizar: la foto sigue al dedo. De costado cambia, hacia abajo la página baja como siempre */
  let x=0,y=0,T=0,ult=0,vel=0,pid=null,va=false,d=0,q=0,corta=false;
  const suelta=ok=>{if(pid===null)return;pid=null;if(!va)return;va=false;H.classList.remove('desliza');if(d)ir(otra(d),d,Math.max(q,.001),ok&&(q>.22||vel*-d>.35));d=0;setTimeout(()=>corta=false)};
  H.addEventListener('pointerdown',e=>{if(pid!==null||e.button||e.target.closest('.hpu'))return;pid=e.pointerId;x=ult=e.clientX;y=e.clientY;T=e.timeStamp;vel=0;va=false;d=0;q=0;corta=false});
  addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const dx=e.clientX-x,dy=e.clientY-y;
    if(!va){if(Math.hypot(dx,dy)<8)return;if(Math.abs(dx)<=Math.abs(dy)){pid=null;return}va=corta=true;toma();H.classList.add('desliza');try{H.setPointerCapture(pid)}catch{}}
    const dt=e.timeStamp-T;if(dt>0){vel=vel*.5+(e.clientX-ult)/dt*.5;ult=e.clientX;T=e.timeStamp}
    const nd=dx<0?1:-1;if(nd!==d){if(d)limpia();d=nd;const f=im(otra(d));if(G&&f)gsap.killTweensOf(f),gsap.set(f,{scale:1.1})}
    q=Math.min(1,Math.abs(dx)/H.clientWidth);if(G)pose(otra(d),d,q)});
  addEventListener('pointerup',e=>{if(e.pointerId===pid){if(e.timeStamp-T>90)vel=0;suelta(true)}});addEventListener('pointercancel',e=>{if(e.pointerId===pid)suelta(false)});
  /* Si se deslizó empezando sobre un botón, no lo toca. Tampoco se arrastra la foto como archivo */
  H.addEventListener('click',e=>{if(corta){e.preventDefault();e.stopPropagation()}},true);H.addEventListener('dragstart',e=>e.preventDefault())}
new IntersectionObserver(e=>{ve=e[0].isIntersecting;estado()}).observe(H);{let m=false;new MutationObserver(()=>{const x=document.documentElement.classList.contains('menu');if(x!==m){m=x;estado()}}).observe(document.documentElement,{attributeFilter:['class']})}estado()}
matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('anima');
/* Ilustraciones: se arman al entrar y se pausan fuera de pantalla */
{const o=new IntersectionObserver(L=>L.forEach(x=>{x.target.classList.toggle('quieta',!x.isIntersecting);if(x.isIntersecting)x.target.classList.add('va')}),{threshold:.25});document.querySelectorAll('[data-iso]').forEach(e=>{e.innerHTML=Iso[e.dataset.iso]();o.observe(e)})}
/* Divisor a escala */
const pinta=()=>{$('oa').textContent=$('ra').value+' cm';$('z').innerHTML=Iso.divisor(+$('ra').value)};$('ra').addEventListener('input',pinta);pinta();
/* Puerta cerrada y abierta */
$('cr').addEventListener('input',e=>{const v=+e.target.value,c=$('c');c.style.setProperty('--p',v+'%');c.classList.toggle('casi0',v<26);c.classList.toggle('casi1',v>74);e.target.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')});
['pointerdown','pointerup','pointercancel'].forEach(n=>$('cr').addEventListener(n,()=>$('c').classList.toggle('agarra',n==='pointerdown')));
/* Productos: siempre desde productos.json. El orden de los más vendidos es el de la tienda al 30/12/2026 */
const VEN=['barra-minimal','divisor-de-balcones-jardin-vertical','banqueta-minimal','set-barra-y-banquetas','banco-kondi'],URL_T='tienda.html#';
const min=p=>Math.min(...p.variantes.map(v=>v.precio)),precio=p=>!p.variantes.length?'A cotizar':(new Set(p.variantes.map(v=>v.precio)).size>1?'desde ':'')+pesos(min(p))+(p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:''),cuotas=p=>`<span class="cuotas">3 cuotas sin interés de ${pesos(min(p)/3)}</span>`;
Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([{productos:P},F])=>{const de=id=>P.find(p=>p.id===id);
  const foto=(id,c)=>F[id].fotos.find(f=>f.si?.color===c);
  $('riel').innerHTML=P.filter(p=>p.antes).map(p=>{const n=foto(p.id,'Negro'),b=foto(p.id,'Blanco');return`<div class="of"><a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><span class="promo">${Math.round((1-min(p)/p.antes)*100)}% menos</span><img src="${n.src}" alt="${n.alt}" loading="lazy">${b?`<img src="${b.src}" alt="" loading="lazy">`:''}</div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a><button class="mas" type="button" data-mas="${p.id}" aria-label="Agregar ${p.nombre} al carrito"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>${b?`<div class="colo" role="group" aria-label="Color de ${p.nombre}"><button type="button" aria-pressed="true" aria-label="Negro"><i style="--c:#17181a"></i></button><button type="button" aria-pressed="false" aria-label="Blanco"><i style="--c:#fff"></i></button></div>`:''}</div>`}).join('');
  $('riel').querySelectorAll('.colo button').forEach(b=>b.addEventListener('click',()=>{const w=b.getAttribute('aria-label')==='Blanco';b.closest('.of').classList.toggle('bl',w);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
  $('prods').innerHTML=VEN.map(de).map(p=>{const f=F[p.id].fotos[0];return`<a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a>`}).join('');
  self.Mov?.fotos();self.Esc?.tarjetas($('prods'));
  /* Quien llega con #preguntas u otra sección baja recién cuando la página tiene su alto final */
  const va=()=>setTimeout(()=>{const d=location.hash.length>1&&$(location.hash.slice(1));if(d&&d.tagName==='DETAILS')d.open=true;if(!d||scrollY>4)return;self.ScrollTrigger?.refresh();const y=d.getBoundingClientRect().top+scrollY-88;self.Suave?Suave.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'})},60);
  document.readyState==='complete'?va():addEventListener('load',va,{once:true});
}).catch(x=>{console.error(x);$('prods').innerHTML='<p>No pudimos cargar los productos. <a href="">Probar de nuevo</a></p>'});
addEventListener('hashchange',()=>{const d=$(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.querySelector('summary').focus({preventScroll:true})}});
self.Esc?.();
}

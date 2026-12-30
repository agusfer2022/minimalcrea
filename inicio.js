{
if(self.Videos)document.getElementById('vi').innerHTML=Videos('proyectos');self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: una foto por vez a todo el ancho, y la palabra acompaña. Sin controles. Se detiene fuera de pantalla, con el menú abierto o con "reducir movimiento" */
{const H=$('port'),P=[...$('pans').children],W=[...$('rota').children],n=P.length,G=!matchMedia('(prefers-reduced-motion:reduce)').matches&&self.gsap;let k=0,ve=true,t;
const im=i=>P[i].querySelector('img');
const va=()=>{const j=(k+1)%n,f=im(j);if(!f.complete||!f.naturalWidth){f.loading='eager';return}const a=k;k=j;P.forEach((p,i)=>p.style.zIndex=i===j?2:i===a?1:0);
  gsap.killTweensOf([P[j],f]);gsap.fromTo(P[j],{clipPath:'inset(0% 0% 0% 100%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'expo.inOut'});gsap.fromTo(f,{scale:1.22},{scale:1.1,duration:1.3,ease:'expo.inOut'});gsap.to(f,{scale:1,duration:5.500,delay:1.3,ease:'none'});
  gsap.to(W[a],{yPercent:-110,duration:.7,ease:'expo.in',onComplete:()=>W[a].classList.remove('on')});W[j].classList.add('on');gsap.fromTo(W[j],{yPercent:110},{yPercent:0,duration:.9,ease:'expo.out',delay:.6})};
const estado=()=>{clearInterval(t);if(G&&ve&&!document.documentElement.classList.contains('menu'))t=setInterval(()=>document.hidden||va(),5200)};
P[0].style.zIndex=1;if(G)gsap.fromTo(im(0),{scale:1.1},{scale:1,duration:6,ease:'none'});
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

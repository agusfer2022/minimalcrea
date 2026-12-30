{
if(self.Videos)document.getElementById('vi').innerHTML=Videos('proyectos');self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: el balcón que mirás se agranda. En el teléfono, el que queda adelante */
{const B=$('bals'),L=[...B.children],pon=l=>L.forEach(x=>x.classList.toggle('on',x===l));pon(L[0]);
L.forEach(l=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pon(l)});l.addEventListener('focusin',()=>pon(l))});
B.addEventListener('scroll',()=>{const r=B.getBoundingClientRect();pon(L.reduce((a,l)=>Math.abs(l.getBoundingClientRect().left-r.left-20)<Math.abs(a.getBoundingClientRect().left-r.left-20)?l:a))},{passive:true})}
/* Divisor a escala */
const pinta=()=>{$('oa').textContent=$('ra').value+' cm';$('z').innerHTML=dibujo({tipo:'divisor',ancho:+$('ra').value,alto:240,nombre:'Divisor'},{persona:true,cotas:true,lienzo:180})};
$('ra').addEventListener('input',pinta);pinta();
/* Puerta cerrada y abierta */
$('cr').addEventListener('input',e=>{const v=+e.target.value;$('c').style.setProperty('--p',v+'%');e.target.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')});
/* Productos: siempre desde productos.json. El orden de los más vendidos es el de la tienda al 30/12/2026 */
const VEN=['barra-minimal','divisor-de-balcones-jardin-vertical','banqueta-minimal','set-barra-y-banquetas','banco-kondi'],URL_T='tienda.html#';
const min=p=>Math.min(...p.variantes.map(v=>v.precio)),precio=p=>!p.variantes.length?'A cotizar':(new Set(p.variantes.map(v=>v.precio)).size>1?'desde ':'')+pesos(min(p))+(p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:''),cuotas=p=>`<span class="cuotas">3 cuotas sin interés de ${pesos(min(p)/3)}</span>`;
Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([{productos:P},F])=>{const de=id=>P.find(p=>p.id===id);
  document.querySelectorAll('.bal').forEach(a=>a.querySelector('.pr').innerHTML=precio(de(a.dataset.p)));
  const foto=(id,c)=>F[id].fotos.find(f=>f.si?.color===c);
  $('riel').innerHTML=P.filter(p=>p.antes).map(p=>{const n=foto(p.id,'Negro'),b=foto(p.id,'Blanco');return`<div class="of"><a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><span class="promo">${Math.round((1-min(p)/p.antes)*100)}% menos</span><img src="${n.src}" alt="${n.alt}" loading="lazy">${b?`<img src="${b.src}" alt="" loading="lazy">`:''}</div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a>${b?`<div class="colo" role="group" aria-label="Color de ${p.nombre}"><button type="button" aria-pressed="true" aria-label="Negro"><i style="--c:#17181a"></i></button><button type="button" aria-pressed="false" aria-label="Blanco"><i style="--c:#fff"></i></button></div>`:''}</div>`}).join('');
  $('riel').querySelectorAll('.colo button').forEach(b=>b.addEventListener('click',()=>{const w=b.getAttribute('aria-label')==='Blanco';b.closest('.of').classList.toggle('bl',w);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
  $('prods').innerHTML=VEN.map(de).map(p=>{const f=F[p.id].fotos[0];return`<a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a>`}).join('');
  self.Mov?.fotos();self.Esc?.tarjetas($('prods'));flechas();
  /* Quien llega con #preguntas u otra sección baja recién cuando la página tiene su alto final */
  const va=()=>setTimeout(()=>{const d=location.hash.length>1&&$(location.hash.slice(1));if(!d||scrollY>4)return;self.ScrollTrigger?.refresh();const y=d.getBoundingClientRect().top+scrollY-88;self.Suave?Suave.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'})},60);
  document.readyState==='complete'?va():addEventListener('load',va,{once:true});
}).catch(x=>{console.error(x);$('prods').innerHTML='<p>No pudimos cargar los productos. <a href="https://minimalcrea.mitiendanube.com/productos/">Verlos en la tienda</a></p>'});
/* Flechas de las ofertas */
const R=$('riel'),FL=[...document.querySelectorAll('[data-ir]')],flechas=()=>{FL[0].disabled=R.scrollLeft<8;FL[1].disabled=R.scrollLeft>R.scrollWidth-R.clientWidth-8};
FL.forEach(b=>b.addEventListener('click',()=>R.scrollBy({left:b.dataset.ir*(R.firstElementChild.offsetWidth+3)*2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));R.addEventListener('scroll',flechas,{passive:true});
self.Esc?.();
}

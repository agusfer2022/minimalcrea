{
if(self.Videos)document.getElementById('vi').innerHTML=Videos('proyectos');self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: pasan los trabajos y la palabra acompaña. Cada barrita marca lo que falta */
{const H=$('port'),P=[...$('pans').children],W=[...$('rota').children],S=[...H.querySelectorAll('.sg')],pp=H.querySelector('.pp'),n=P.length,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,G=!quieto&&self.gsap;let k=0,pos={v:0},pausa=quieto,ve=true;
const pone=()=>{const c=innerWidth>860?3:1;P.forEach((e,i)=>{let d=((i-pos.v)%n+n)%n;if(d>n-1)d-=n;const v=d>-1&&d<c;e.style.visibility=v?'visible':'hidden';if(v){e.style.transform=`translate3d(${d*100}%,0,0)`;e.firstElementChild.style.transform=`translate3d(${-d*(c>1?4:9)}%,0,0)`}})};
const va=j=>{const antes=k;k=(j%n+n)%n;if(k===antes)return;const paso=((k-antes)%n+n)%n,d=paso>n/2?paso-n:paso;
  S.forEach((b,i)=>{b.classList.toggle('on',i===k);b.classList.toggle('ya',i<k)});if(G){gsap.killTweensOf(pos);gsap.to(pos,{v:Math.round(pos.v)+d,duration:1.3,ease:'expo.inOut',onUpdate:pone});
    W.forEach((w,i)=>{gsap.killTweensOf(w);if(i===antes)gsap.to(w,{yPercent:-110,duration:.7,ease:'expo.in',onComplete:()=>w.classList.remove('on')});else if(i!==k)w.classList.remove('on')});W[k].classList.add('on');gsap.fromTo(W[k],{yPercent:110},{yPercent:0,duration:.9,ease:'expo.out',delay:.6})}
  else{pos.v=k;pone();W.forEach((w,i)=>w.classList.toggle('on',i===k))}};
const estado=()=>H.classList.toggle('quieto',pausa||!ve||document.documentElement.classList.contains('menu'));
S.forEach((b,i)=>{b.addEventListener('click',()=>va(i));b.querySelector('i').addEventListener('animationend',()=>va(k+1))});S[0].classList.add('on');
const boton=()=>{pp.setAttribute('aria-pressed',pausa);pp.setAttribute('aria-label',pausa?'Seguir':'Pausar')};if(quieto)pp.hidden=true;pp.addEventListener('click',()=>{pausa=!pausa;boton();estado();H.querySelectorAll('video').forEach(v=>pausa?v.pause():v.play().catch(()=>{}))});
new IntersectionObserver(e=>{ve=e[0].isIntersecting;estado()}).observe(H);new MutationObserver(estado).observe(document.documentElement,{attributeFilter:['class']});addEventListener('resize',pone);pone();estado()}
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
  $('riel').innerHTML=P.filter(p=>p.antes).map(p=>{const n=foto(p.id,'Negro'),b=foto(p.id,'Blanco');return`<div class="of"><a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><span class="promo">${Math.round((1-min(p)/p.antes)*100)}% menos</span><img src="${n.src}" alt="${n.alt}" loading="lazy">${b?`<img src="${b.src}" alt="" loading="lazy">`:''}</div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a>${b?`<div class="colo" role="group" aria-label="Color de ${p.nombre}"><button type="button" aria-pressed="true" aria-label="Negro"><i style="--c:#17181a"></i></button><button type="button" aria-pressed="false" aria-label="Blanco"><i style="--c:#fff"></i></button></div>`:''}</div>`}).join('');
  $('riel').querySelectorAll('.colo button').forEach(b=>b.addEventListener('click',()=>{const w=b.getAttribute('aria-label')==='Blanco';b.closest('.of').classList.toggle('bl',w);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
  $('prods').innerHTML=VEN.map(de).map(p=>{const f=F[p.id].fotos[0];return`<a class="tarjeta" href="${URL_T}${p.id}"><div class="foto"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div><div class="tx"><b>${p.nombre}</b><span class="precio">${precio(p)}</span>${cuotas(p)}</div></a>`}).join('');
  self.Mov?.fotos();self.Esc?.tarjetas($('prods'));
  /* Quien llega con #preguntas u otra sección baja recién cuando la página tiene su alto final */
  const va=()=>setTimeout(()=>{const d=location.hash.length>1&&$(location.hash.slice(1));if(!d||scrollY>4)return;self.ScrollTrigger?.refresh();const y=d.getBoundingClientRect().top+scrollY-88;self.Suave?Suave.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'})},60);
  document.readyState==='complete'?va():addEventListener('load',va,{once:true});
}).catch(x=>{console.error(x);$('prods').innerHTML='<p>No pudimos cargar los productos. <a href="https://minimalcrea.mitiendanube.com/productos/">Verlos en la tienda</a></p>'});
self.Esc?.();
}

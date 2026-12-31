/* Hecho por armar/estaticos.py */
/* Puente entre Tiendanube y el diseño. Tiendanube escribe los datos de cada producto en la página (snippets/minimal-dato.tpl) y acá se pasan a la forma que usan la tienda, la ficha y el buscador.
   Ningún precio, cuota ni stock está escrito en el diseño */
document.documentElement.classList.add('mc-js');
self.Tienda=(()=>{
const J=(s,d=null)=>{try{return JSON.parse(s)??d}catch{return d}},D=document.getElementById('mc-config')?.dataset||{},num=D.wa||'';
const u={inicio:D.inicio||'/',productos:D.productos||'/productos/',buscar:D.buscar||'/search/',carrito:D.carrito||'/comprar/',proyectos:D.proyectos||'/proyectos/',estudio:D.estudio||'/estudio/',cotizar:D.cotizar||'/cotizar/'};
const wa=t=>`https://wa.me/${num}?text=${encodeURIComponent(t)}`,pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
const clave=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* "$175.000,50" pasa a 175000.5 */
const plata=v=>{if(typeof v==='number')return v;const n=parseFloat(String(v??'').replace(/[^\d.,]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return n>0?n:null};
const nombre=s=>String(s||'').split(/[?#]/)[0].split('/').pop().replace(/-\d+-\d+(?=\.\w+$)/,''),NADA='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 5"/%3E';
const lista=v=>Array.isArray(v)?v:String(v||'').split('|').map(x=>x.trim()).filter(Boolean),entero=v=>parseInt(v)||null;
const P={};
const lee=el=>{const d=J(el.dataset.p);if(!d)return null;const c=d.campos||{},vars=(d.variaciones||[]).map(x=>({...x,k:x.nombre.toLowerCase()}));
  let V=d.muestra?(d.variantes||[]).map(v=>({id:v.id??'',opciones:Object.fromEntries(vars.map((x,i)=>[x.k,v['option'+i]])),precio:v.price_number??plata(v.price_short),hay:v.available!==false,foto:v.image??null,url:v.image_url||''})).filter(v=>v.precio&&!v.contact):[];
  if(d.muestra&&!V.length&&d.precio)V=[{opciones:{},precio:d.precio/100,hay:!!d.hay}];
  const an=entero(c.ancho_cm),pr=entero(c.profundidad_cm),al=entero(c.alto_cm),tipo=c.dibujo||'';
  const p={id:d.id,pid:d.pid,url:d.url,nombre:d.nombre,linea:c.bajada||'',material:c.material||'',camino:!V.length?'proyecto':c.a_medida?'a-tu-medida':'comprar',variantes:V,vars,antes:d.antes?d.antes/100:null,cuotas:d.cuotas||0,cat:d.cat||'',catUrl:d.catUrl||'',tipo,medidasCm:an||al?{ancho:an,profundidad:pr,alto:al}:null,dibujo:tipo&&an&&al&&!['barra','set','nido','divisor','cerramiento','banqueta'].includes(tipo)?{tipo,ancho:an,alto:al}:null};
  if(!an||!pr||!al)if(p.medidasCm)delete p.medidasCm.ancho;
  /* Qué foto va con cada opción: la que Mau asigna a la variante en el panel */
  const fotos=(d.fotos||[]).map(x=>{const L=V.filter(v=>v.foto&&String(v.foto)===String(x.id)||v.url&&nombre(v.url)===nombre(x.src));let si;if(L.length&&L.length<V.length)si=Object.fromEntries(Object.entries(L[0].opciones).filter(([k,w])=>L.every(v=>v.opciones[k]===w)));return{src:x.src,alt:x.alt||d.nombre,...(si&&Object.keys(si).length?{si}:{})}});
  const obra=x=>/^obra:/i.test(x.alt),f={fotos:fotos.filter(x=>!obra(x)),obras:fotos.filter(obra).map(x=>({...x,alt:x.alt.replace(/^obra:\s*/i,'')})),para:c.para_que_sirve||'',cuidado:lista(c.cuidado),preguntas:(Array.isArray(c.preguntas)?c.preguntas:[]).map(x=>[x.pregunta,x.respuesta]).filter(x=>x[0]&&x[1]),combina:lista(c.combina).map(x=>x.split('/').filter(Boolean).pop()),anchoMin:an,entrega:c.entrega||null,instala:c.envio_incluido||null};
  if(!f.fotos.length)f.fotos=[{src:NADA,alt:d.nombre}];P[p.id]=p;return{p,f}};
/* Todos los productos de una lista, aunque Tiendanube la parta en páginas */
const junta=async(doc=document)=>{const a={productos:[],F:{}},ya=new Set();for(let i=0;i<20;i++){doc.querySelectorAll('[data-lista] [data-p]').forEach(e=>{const x=lee(e);if(!x||ya.has(x.p.id))return;ya.add(x.p.id);a.productos.push(x.p);a.F[x.p.id]=x.f});const n=doc.querySelector('[data-lista]')?.dataset.sigue;if(!n)break;doc=await trae(n)}return a};
const trae=async h=>{const r=await fetch(h,{credentials:'same-origin'});if(!r.ok)throw Error(h+' '+r.status);return new DOMParser().parseFromString(await r.text(),'text/html')};
let T,O;const todos=()=>T??=(document.querySelector('[data-lista][data-raiz="1"]')?junta():trae(u.productos).then(junta)).then(a=>{if(!a.productos.length)throw Error('sin productos');return a}).catch(e=>{T=null;throw e});
const obras=()=>O??=trae(u.proyectos).then(d=>[...d.querySelectorAll('[data-o]')].map(e=>J(e.dataset.o)).filter(Boolean)).catch(()=>[]);
const capa=()=>{let c=document.getElementById('mc-capa');if(!c){c=document.createElement('div');c.id='mc-capa';c.className='mc mc-capa';document.body.append(c)}return c};
const cuotas=(p,v,a='',b='')=>p.cuotas>1?`${a}${p.cuotas} cuotas sin interés de ${pesos(v/p.cuotas)}${b}`:'';
const ca=location.pathname,es=x=>{const p=new URL(x,location).pathname;return p!==new URL(u.inicio,location).pathname&&ca.startsWith(p.replace(/index\.html$/,''))};
const listo=f=>document.readyState==='loading'?addEventListener('DOMContentLoaded',f):setTimeout(f);
return{listo,num,u,wa,J,P,lee,junta,todos,obras,capa,cuotas,clave,pesos,v:J(document.querySelector('[data-v]')?.dataset.v,{}),inicio:!!document.querySelector('[data-mc-inicio]'),
  donde:document.querySelector('[data-mc-inicio]')?'inicio':document.querySelector('[data-vista=ficha],[data-lista]')?'productos':['cotizar','estudio','proyectos'].find(k=>es(u[k]))||''}})();

/* Movimiento compartido. Si este archivo falla, el sitio funciona igual, sin animar. */
self.Mov=(()=>{
  const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,ms=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n))||0;
  const visto=new WeakSet();
  /* Avisa solo cuando algo ENTRA: lo que ya estaba a la vista al empezar se deja como está */
  const alEntrar=(els,hacer,margen='0px')=>{const antes=new WeakSet(),o=new IntersectionObserver(L=>L.forEach(x=>{if(!x.isIntersecting){antes.add(x.target);return}o.unobserve(x.target);if(antes.has(x.target))hacer(x.target)}),{rootMargin:margen});els.forEach(e=>o.observe(e))};
  const fotos=(raiz=document)=>{if(quieto()||self.Esc)return;const L=[...raiz.querySelectorAll('main .mc img')].filter(i=>!visto.has(i)&&!i.closest('.pu,.tir,.min,.port,.cmp,[data-listones],.base'));L.forEach(i=>visto.add(i));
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

/* Preguntas: se abren y cierran con alto animado. Sin movimiento o sin JavaScript, abren al instante */
document.addEventListener('click',e=>{const s=e.target.closest('.preg summary');if(!s)return;const d=s.parentNode;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!d.animate)return;e.preventDefault();
  const mueve=(d,abre)=>{const y=d.offsetHeight;d._a?.cancel();d.classList.toggle('abierta',abre);d.open=true;const h=abre?d.scrollHeight:d.firstElementChild.offsetHeight;const a=d._a=d.animate({height:[y+'px',h+'px']},{duration:480,easing:'cubic-bezier(.3,.9,.2,1)'});if(abre)d.lastElementChild.animate({opacity:[0,1],transform:['translateY(18px)','none']},{duration:520,delay:90,fill:'backwards',easing:'cubic-bezier(.2,.9,.2,1)'});a.onfinish=()=>{d._a=null;if(!abre)d.open=false;self.ScrollTrigger?.refresh()}};
  const abre=!d.classList.contains('abierta');if(abre)d.parentNode.querySelectorAll('.abierta').forEach(o=>o!==d&&mueve(o,false));mueve(d,abre)});
document.addEventListener('toggle',e=>{if(e.target.matches?.('.preg details')&&!e.target._a)e.target.classList.toggle('abierta',e.target.open)},true);
/* Pinta de naranja lo recorrido en las barras */
{const p=i=>i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%'),R='input[type=range]:not(.corre)';document.addEventListener('input',e=>e.target.matches(R)&&p(e.target));const t=()=>document.querySelectorAll(R).forEach(p);Tienda.listo(()=>{document.querySelectorAll('.preg details[open]').forEach(d=>d.classList.add('abierta'));t();new MutationObserver(t).observe(document.querySelector('main'),{childList:true,subtree:true})})}

;/* Abre y cierra el panel del menú: clic, Escape, clic afuera y salida con teclado */
{const enc=document.querySelector('.mc .enc');if(enc){const pan=enc.querySelector('.panel'),bs=[...enc.querySelectorAll('[aria-controls=panel]')];
const H=document.documentElement,chico=()=>innerWidth<861,G=()=>self.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Una sola línea de tiempo: el panel baja como un toldo y adentro todo entra en cadena. Al cerrar, se recorre al revés y más rápido; si se toca en el medio, cambia de dirección sin saltos */
let ab=false,tl=null,ya0=0;
const fin=()=>{tl?.kill();tl=null;pan.hidden=true;pan.inert=false;H.classList.remove('mc-menu');if(self.gsap)gsap.set([pan,...pan.querySelectorAll('.m,.ca,.cm,.cats')],{clearProps:'borderBottomColor,clipPath,transform,opacity,visibility,willChange'})};
const pon=(v,ya)=>{if(v===ab){if(!v&&ya&&tl)fin();return}ab=v;const m=chico();
  if(v&&pan.hidden){const r=enc.getBoundingClientRect();enc.style.setProperty('--at',Math.max(0,Math.round(r.top))+'px');enc.style.setProperty('--pt',Math.round(Math.max(0,r.top)+r.height)+'px')}
  if(v){ya0=scrollY;pan.hidden=false;H.classList.add('mc-menu')}pan.inert=!v;enc.classList.toggle('osc',v);v&&m?self.Suave?.stop():self.Suave?.start();
  bs.forEach(b=>b.setAttribute('aria-expanded',v));enc.querySelector('.abre').setAttribute('aria-label',v?'Cerrar menú':'Menú');
  if(ya||!G()){if(!v)fin();return}
  if(v&&tl)return void tl.timeScale(1).play();
  if(!v)return tl&&tl.time()>0?void tl.timeScale(1.7).reverse():fin();
  const L=[...pan.querySelectorAll(m?'.m,.ca,.cm':'.ca')].filter(x=>x.offsetParent);
  tl=gsap.timeline({onReverseComplete:fin}).fromTo(pan,{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:m?.75:.6,ease:'power3.inOut'},0)
    .fromTo(L,{y:m?36:28,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:'power3.out',stagger:{each:.045}},m?.24:.18);
  if(m)tl.from(pan.querySelector('.cats'),{borderBottomColor:'transparent',duration:.4,ease:'none'},.6)};
/* Las fotos del menú se piden con la página ya cargada, así no aparecen de golpe al abrirlo */
addEventListener('load',()=>(self.requestIdleCallback||setTimeout)(()=>pan.querySelectorAll('img').forEach(x=>x.loading='eager')));
bs.forEach(b=>b.addEventListener('click',()=>pon(!ab)));
/* Marca en el menú dónde está la persona */
const aca=()=>{const n=Tienda.donde;enc.querySelectorAll('[data-n]').forEach(e=>e.dataset.n===n?e.setAttribute('aria-current',e.tagName==='BUTTON'?'true':'page'):e.removeAttribute('aria-current'))};aca();
/* Con Tab, del botón Productos se pasa al panel y, al terminarlo, se sigue por el menú */
enc.addEventListener('keydown',e=>{if(e.key!=='Tab'||!ab)return;const b=bs[0];if(!b.offsetParent)return;const L=[...pan.querySelectorAll('a')].filter(x=>x.offsetParent),f=document.activeElement,ir=x=>{e.preventDefault();x.focus()};
if(!e.shiftKey&&f===b)ir(L[0]);else if(!e.shiftKey&&f===L.at(-1))ir(b.nextElementSibling);else if(e.shiftKey&&f===L[0])ir(b);else if(e.shiftKey&&f===b.nextElementSibling)ir(L.at(-1))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ab){pon(false);bs.find(b=>b.offsetParent)?.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(!enc.contains(e.target)||e.target.closest('.panel a'))pon(false)});
/* Bajar la página cierra el panel en la computadora. Nada queda trabado al volver con el botón del navegador o al girar el teléfono */
addEventListener('scroll',()=>{if(ab&&innerWidth>860&&Math.abs(scrollY-ya0)>120)pon(false)},{passive:true});
addEventListener('resize',()=>{if(ab&&innerWidth>860&&H.scrollWidth)pon(false,true)});
addEventListener('pageshow',e=>{if(!e.persisted)return;pon(false,true);document.querySelectorAll('dialog[open]').forEach(d=>d.close());H.classList.remove('mc-trabada');self.Suave?.start()});
enc.addEventListener('focusout',e=>{if(e.relatedTarget&&!enc.contains(e.relatedTarget))pon(false)})}}

/* El encabezado se achica apenas se empieza a bajar y vuelve a su alto al llegar arriba */
{const H=document.documentElement,av=document.querySelector('.aviso'),ve=()=>{if(H.classList.contains('mc-menu')||H.classList.contains('mc-trabada'))return;H.classList.toggle('mc-angosto',scrollY>(av?.offsetHeight||0)+36)};addEventListener('scroll',ve,{passive:true});ve();
new MutationObserver(()=>ve()).observe(H,{attributeFilter:['class']})}

/* Pausar o activar las animaciones de todo el sitio */
{const B=document.querySelectorAll('[data-calma]');B.forEach(b=>{b.textContent=self.Calma?.si?'Activar animaciones':'Pausar animaciones';b.addEventListener('click',()=>self.Calma?.cambia())})}

/* La franja de arriba se cierra con la x y le deja su lugar a la foto */
{const x=document.getElementById('ax'),H=document.documentElement,c=()=>{H.classList.add('mc-sinaviso');H.style.removeProperty('--aviso');self.ScrollTrigger?.refresh()};
x?.addEventListener('click',()=>{try{sessionStorage.setItem('sinaviso','1')}catch{}document.querySelector('.mc .enc .marca').focus({preventScroll:true});
if(self.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gsap.fromTo(H,{'--aviso':'40px'},{'--aviso':'0px',duration:.5,ease:'power3.inOut',onComplete:c});else c()})}

;/* Buscador: entiende frases como "mesa blanca hasta 100 mil" o "algo para plantas en 60 cm".
   Todo pasa en el navegador con los productos de la tienda: no manda lo que se escribe a ningún lado */
if(document.getElementById('busca')){const $=i=>document.getElementById(i),D=$('busca'),q=$('bq'),base=Tienda.u.productos,
INI=Tienda.u.inicio,PRO=Tienda.u.proyectos,
pl=s=>s.normalize('NFC').replace(/[À-ÿ]/g,c=>c.normalize('NFD')[0]).toLowerCase(),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),wa=Tienda.wa;
/* Necesidades: con qué palabras se piden y qué las resuelve. Sale de lo que dice cada ficha */
const DIV='divisor-de-balcones-jardin-vertical',IDEA=[
[/^(planta|jardin|macet|verde|enredader|flor)/,{[DIV]:4,'estanteria-macetero':4}],
[/^(vecin|privac|intimid|separ|divisi|divid|biombo|medianer|panel)/,{[DIV]:4,'cerramientos-de-balcon':3}],
[/^(aire|split|acondicionad|compresor)/,{'banco-kondi':5}],
[/^(sentar|asiento|sillon)/,{'banqueta-minimal':4,'silla-nn':4,'banco-baulera':3,'banco-kondi':2}],
[/^(comer|comida|desayun|almorz|almuerz|cenar?$|merend|mate$|cafe|baranda)/,{'barra-minimal':5,'set-barra-y-banquetas':4,'mesa-plegable':3,'mesa-de-arrime':2}],
[/^(trabaj|compu|notebook|laptop|escritorio|estudiar)/,{'barra-minimal':4,'mesa-de-arrime':4}],
[/^(escob|limpieza|limpiar)/,{'mueble-escobero':6,'mueble-de-guardado':4}],
[/^(guard|orden|herramient|mascota|baul|armario|placar|almacen)/,{'mueble-de-guardado':5,'mueble-escobero':4,'banco-baulera':4}],
[/^(lavarrop|termotanq|lavader|calefon|nicho|puerta)/,{'puertas-a-medida':5,'muebles-a-medida':2}],
[/^(chic|pequen|angost|plieg|plegab|plegar|achic)/,{'barra-minimal':3,'mesa-plegable':4,'mesa-nido':3,'mueble-escobero':3,'mesa-de-arrime':2}],
[/^(alquil|perfor|agujer|amur)/,{[DIV]:4,'mueble-de-guardado':3,'banco-kondi':2,'banco-baulera':2}],
[/^(visita|gente|amig|invitad)/,{'mesa-nido':4,'set-barra-y-banquetas':3,'barra-minimal':3}],
[/^(living|adentro|interior)/,{'mesa-ratona':4,'mesa-de-arrime':4,'mesa-nido':3,'silla-nn':3}],
[/^(tapar|cubrir|ocultar|esconder)/,{'puertas-a-medida':3,'banco-kondi':3,'cerramientos-de-balcon':3,[DIV]:2}],
[/^(medida|personaliz|especial|disen)/,{'muebles-a-medida':5,'puertas-a-medida':4,'cerramientos-de-balcon':4}]];
const DUDA=[['p1','¿Hay que perforar?',/perfor|agujer|amur|fija/],['p2','¿Y si alquilo?',/alquil|inquilin/],['p3','¿Tienen que venir a medir?',/medir|visita/],['p4','¿Llegan a mi zona?',/envi|zona|llega|caba|provincia|instala|gratis/],['p5','¿Cuánto tarda?',/tarda|demora|plazo|dias|cuando/],['p6','¿Soporta las plantas?',/planta|jardin|macet/],['p7','¿Y si mi balcón no tiene techo?',/techo/]],
IR=[['Cotizar a medida',Tienda.u.cotizar,/medida|cotiz|presup|disen|foto/],['Estudio y taller',Tienda.u.estudio,/estudio|taller|direcc|donde|local|arquitect|mau$/],['Ver las ofertas',base+'#ofertas',/ofert|promo|descuent|rebaj/]];
const VACIAS=new Set('a al algo ante busco buscar con como cual cuanto cuesta de del el en es esta este esto entra entre estoy hay la las lo los me mi mis necesito no para pero por que quepa quiero quisiera se sea si sin sobre son su sus tengo tener tiene tenga todo todos un una uno unas unos y ya o hasta menos mas balcon balcones terraza espacio lugar mueble muebles precio pesos plata poco afuera exterior queda quedan hacen hace venden vende donde'.split(' '));
const COLOR={blanc:'Blanco',negr:'Negro'},MAD={pino:'Pino',eucalipt:'Eucalipto',roble:'Pino teñido tono roble'};
let L,voc=[];
const raiz=w=>w.length>4?w.replace(/(es|s)$/,''):w,pal=s=>pl(s).split(/[^a-z0-9ñ]+/).filter(w=>w.length>1).map(raiz);
const carga=()=>L??=Tienda.todos().then(async a=>[a,a.F,await Tienda.obras()]).then(([a,F,O])=>{const T=a.productos.map((p,i)=>({p,i,F:F[p.id],n:pal(p.nombre),t:pal(p.linea+' '+p.material+' '+p.variantes.flatMap(v=>Object.values(v.opciones)).join(' ')),c:pal(F[p.id].para)}));
  voc=[...new Set([...T.flatMap(x=>[...x.n,...x.t]),...'planta jardin vecino privacidad aire acondicionado comer desayunar trabajar guardar escoba lavarropa termotanque plegable angosto alquilo perforar oferta barato medida divisor cotizar envio'.split(' ')])].filter(w=>w.length>3&&!/\d/.test(w));
  return{T,O:O.map(o=>({o,c:pal([o.nombre,o.problema,o.solucion].join(' '))}))}});
/* Distancia entre palabras, para perdonar errores de tipeo */
const lejos=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
const conoce=w=>IDEA.some(([r])=>r.test(w))||voc.some(v=>v.startsWith(w))||DUDA.some(d=>d[2].test(w))||IR.some(d=>d[2].test(w));
const arregla=w=>{if(w.length<4||conoce(w))return w;let m=w.length>6?3:2,r=null;for(const v of voc){if(Math.abs(v.length-w.length)>=m)continue;const d=lejos(w,v);if(d<m){m=d;r=v}}return r};
/* Lee la frase: separa precio, ancho, color, madera y ofertas, y deja las palabras sueltas */
const lee=s=>{let t=pl(s);const f=[],num=(n,u)=>{let v=parseFloat(n.replace(/\.(?=\d{3})/g,'').replace(',','.'));if(/^(mil|k|lucas?)$/.test(u||''))v*=1e3;else if(/^(millon(es)?|palos?)$/.test(u||''))v*=1e6;return v},saca=(re,fn)=>{const m=re.exec(t);if(!m)return;const x=fn(m);if(!x)return;f.push({...x,de:m.index,a:m.index+m[0].length});t=t.slice(0,m.index)+' '.repeat(m[0].length)+t.slice(m.index+m[0].length)};
  const N='\\$?\\s*(\\d[\\d.,]*)\\s*(mil(?!l)|k|lucas?|millon(?:es)?|palos?)?\\b';
  saca(/\b(?:(?:en|de|hasta|tengo|menos de)\s+)?(?:un\s+)?metro y medio\b/,()=>({k:'cm',v:150}));saca(/\bmedio metro\b/,()=>({k:'cm',v:50}));saca(/\b(?:en\s+)?un metro\b/,()=>({k:'cm',v:100}));
  saca(/(?:\b(?:en|de|hasta|tengo|menos de|entra en)\s+)?(\d+(?:[.,]\d+)?)\s*(cms?|centimetros?|mts?|metros?|m)\b/,m=>{const v=Math.round(num(m[1])*(m[2][0]==='c'?1:100));return v>=20&&v<=1000&&{k:'cm',v}});
  saca(new RegExp('\\bentre\\s+'+N+'\\s*(?:y|a)\\s*'+N),m=>{const b=num(m[3],m[4]),a=num(m[1],m[2]||(m[4]&&+m[1]<1000?m[4]:''));return b>=1e4&&{k:'max',v:b,min:a}});
  saca(new RegExp('\\b(?:mas de|desde|arriba de|a partir de)\\s+'+N),m=>{const v=num(m[1],m[2]);return v>=1e4&&{k:'min',v}});
  saca(new RegExp('(?:\\b(?:hasta|por menos de|menos de|no mas de|maximo|max|debajo de|por)\\s+)?'+N),m=>{let v=num(m[1],m[2]);if(!m[2]&&v>=20&&v<=240)return{k:'cm',v};if(!m[2]&&v>240&&v<2000)v*=1e3;return v>=1e4&&{k:'max',v}});
  saca(/\b(?:mas |muy )?(?:barat[oa]s?|economic[oa]s?)\b/,()=>({k:'bar'}));saca(/\b(?:en |de )?(?:ofertas?|promo(?:s|cion|ciones)?|descuentos?|rebajas?|rebajad[oa]s?)\b/,()=>({k:'of'}));
  saca(/\b(?:en |de )?(?:color )?(blanc|negr)[oa]s?\b/,m=>({k:'op',g:'color',v:COLOR[m[1]]}));saca(/\b(?:en |de )?(?:madera de )?(pino|eucalipt|roble)o?\b/,m=>({k:'op',g:'madera',v:MAD[m[1]]}));
  const w=[],mal=[];for(const x of t.split(/[^a-z0-9ñ]+/)){if(x.length<2||VACIAS.has(x))continue;const r=raiz(x),c=arregla(r);if(c&&c!==r)mal.push(c);if(c)w.push(c);else if(x.length>2)w.push(r)}
  return{f,w:[...new Set(w)],mal}};
const DICE={cm:f=>`Entra en ${f.v} cm`,max:f=>f.min?`${pesos(f.min)} a ${pesos(f.v)}`:`Hasta ${pesos(f.v)}`,min:f=>`Desde ${pesos(f.v)}`,bar:()=>'Primero lo más barato',of:()=>'En oferta',op:f=>f.v==='Pino teñido tono roble'?'Tono roble':f.g==='color'?'En '+f.v.toLowerCase():'De '+f.v.toLowerCase()};
/* Puntaje de cada palabra en cada producto */
const punto=(x,w)=>{const en=(l)=>l.some(y=>y===w||w.length>2&&y.startsWith(w));let s=en(x.n)?6:en(x.t)?2:en(x.c)?1:0;for(const[r,m]of IDEA)if(r.test(w)){const k=Object.keys(m).find(k=>x.p.id.startsWith(k));if(k)s=Math.max(s,m[k])}return s};
const filtra=({T,O},l)=>{let ju=[];
  for(const x of T){let V=x.p.variantes,ok=true,nota='',duda=0;const libre=x.p.camino==='proyecto';
    for(const f of l.f){if(f.k==='op'){const h=V.some(v=>v.opciones[f.g]);if(h)V=V.filter(v=>v.opciones[f.g]===f.v);else if(!(f.g==='madera'&&pl(x.p.material).includes(pl(f.v))))ok=false;if(h&&!V.length)ok=false}
      else if(f.k==='of'){if(!x.p.antes)ok=false}else if(f.k==='max'||f.k==='min'){V=V.filter(v=>f.k==='min'?v.precio>=f.v:v.precio<=f.v&&v.precio>=(f.min||0));if(!V.length)ok=false}
      else if(f.k==='cm'){if(libre)nota='Lo hacemos a tu medida';else if(!x.F.anchoMin){duda=1;nota='Preguntanos si entra'}else if(x.F.anchoMin<=f.v)nota=`Entra en ${f.v} cm`;else ok=false}}
    if(ok)ju.push({...x,V,nota,duda,s:l.w.map(w=>punto(x,w))})}
  if(l.w.length){const todas=ju.filter(x=>x.s.every(Boolean));ju=todas.length?todas:ju.filter(x=>x.s.some(s=>s>1));
    /* Si la palabra está en el nombre de algún mueble, no se mezclan otros de la misma línea */
    l.w.forEach((_,i)=>{if(ju.some(x=>x.s[i]>5))ju=ju.filter(x=>x.s[i]>2)})}
  const suma=x=>x.s.reduce((a,b)=>a+b,0),min=x=>x.V.length?Math.min(...x.V.map(v=>v.precio)):9e9,bar=l.f.some(f=>f.k==='bar');
  if(bar)ju=ju.filter(x=>x.V.length);ju.sort((a,b)=>a.duda-b.duda||(bar?min(a)-min(b):0)||suma(b)-suma(a)||(l.f.some(f=>f.k==='cm')&&!l.w.length?(a.p.camino==='proyecto')-(b.p.camino==='proyecto'):0)||a.i-b.i);
  const obras=l.w.length?O.map(x=>({o:x.o,s:l.w.filter(w=>x.c.some(y=>y.startsWith(w.slice(0,6)))).length})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,2):[];
  return{ju,obras}};
const foto=x=>{const o=x.V.length&&x.V.length<x.p.variantes.length?x.V[0].opciones:null;return(o&&x.F.fotos.find(f=>f.si&&Object.entries(f.si).every(([k,v])=>o[k]===v))||x.F.fotos[0]).src};
const FL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M8 5h11v11"/></svg>',X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
const EJ=['Algo para mis plantas','Tapar el aire','Comer afuera','Guardar cosas','Tengo 40 cm','Mesa blanca'],VEN=['barra-minimal','divisor-de-balcones-jardin-vertical','banqueta-minimal','set-barra-y-banquetas'],
/* Frases que completan lo que se está escribiendo */
FR=['mesa blanca','mesa negra','mesa plegable','mesa ratona','mesa para la compu','mesas en oferta','barra de pino','barra de eucalipto','banqueta con respaldo','banco para guardar','banco para tapar el aire','divisor para plantas','divisor sin perforar','privacidad con los vecinos','mueble para escobas','mueble para herramientas','guardar cosas','puertas para el lavarropas','puertas para el termotanque','cerramiento a medida','estantería para plantas','silla negra','silla blanca','comer afuera','trabajar en el balcón','tapar el aire','tapar el termotanque','mueble a medida','plantas y jardín vertical','ofertas en mesas y sillas'],
SUMA=['en blanco','en negro','de eucalipto','en oferta','hasta $200.000','más barato'];

const LU='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21"/></svg>',RE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.600-5.900L4 8.500M4 4v4.500h4.500M12 8v4.500l3 1.800"/></svg>',IZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 18L7 7M7 15V7h8"/></svg>';
let orden=0,vez=0;
/* Lo último que buscó, guardado solo en este navegador */
const ult=()=>{try{const v=JSON.parse(localStorage.getItem('busquedas'));return Array.isArray(v)?v.filter(x=>typeof x==='string').slice(0,3):[]}catch{return[]}},anota=()=>{const s=q.value.trim();if(s.length<3)return;try{localStorage.setItem('busquedas',JSON.stringify([s,...ult().filter(x=>pl(x)!==pl(s))].slice(0,3)))}catch{}};
const marca=(n,W)=>n.split(/(\s+)/).map(p=>{const r=pl(p).replace(/[^a-z0-9ñ]/g,''),w=W.filter(w=>r.startsWith(w)).sort((a,b)=>b.length-a.length)[0];return w?`<mark>${esc(p.slice(0,w.length))}</mark>${esc(p.slice(w.length))}`:esc(p)}).join('');
const fila=(x,W=[])=>{const{p,V}=x,m=V.map(v=>v.precio),d=new Set(m).size>1,o=V.length&&V.length<p.variantes.length?V[0].opciones:null;return`<li><a href="${p.url}"${o?` data-op="${esc(JSON.stringify({id:p.id,op:o}))}"`:''}><img src="${foto(x)}" alt="" width="64" height="64"><span><b>${marca(p.nombre,W)}</b>${m.length?(d?'desde ':'')+pesos(Math.min(...m))+(p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:''):'A cotizar'}${x.nota?`<em>${x.nota}</em>`:''}</span></a></li>`};
/* Al abrir, antes de escribir: lo último buscado, ideas y los más vendidos */
const empieza=B=>{const U=ult();$('bi').innerHTML=(U.length?`<div class="bt"><h3>Buscaste hace poco</h3><button type="button" id="bb">Borrar</button></div><ul class="sg">${U.map(x=>`<li><button type="button" data-q="${esc(x)}">${RE}<span>${esc(x)}</span>${IZ}</button></li>`).join('')}</ul>`:'')+`<h3>¿Qué necesitás?</h3><div class="bf ab">${EJ.map(x=>`<button type="button" data-q="${x}">${x}</button>`).join('')}</div><h3>Lo que más se vende</h3><ul>${(V=>V.length?V:B.T.slice(0,4))(VEN.map(i=>B.T.find(x=>x.p.id.startsWith(i))).filter(Boolean)).map(x=>fila({...x,V:x.p.variantes})).join('')}</ul>`};
const ve=()=>{const yo=++vez;return carga().then(B=>{if(yo!==vez)return;const s=q.value,l=lee(s),nada=!s.trim();$('bx').hidden=!s;$('bi').hidden=!nada;$('br').hidden=nada;if(nada){empieza(B);$('bn').textContent='';return}
  let{ju,obras}=!l.f.length&&!l.w.length?{ju:[],obras:[]}:filtra(B,l),W=pl(s).split(/[^a-z0-9ñ]+/).filter(w=>w&&!VACIAS.has(w)),ya=pl(s).trim().split(/\s+/);
  /* Con una o dos letras ya se muestran los muebles que empiezan así */
  if(!ju.length&&ya.at(-1).length<4&&!/\s$/.test(s)){ju=B.T.filter(x=>ya.every(w=>pal(x.p.nombre).some(n=>n.startsWith(w)))).map(x=>({...x,V:x.p.variantes}));W.push(ya.at(-1))}
  const fr=FR.filter(x=>{const y=pl(x).split(' ');return pl(x)!==pl(s).trim()&&ya.every((w,i)=>i<ya.length-1?y.includes(w):y.some(z=>z.startsWith(w)))}).sort((a,b)=>pl(b).startsWith(pl(s).trim())-pl(a).startsWith(pl(s).trim())).slice(0,ju.length?2:4);
  $('bs').innerHTML=fr.map(x=>`<li><button type="button" data-q="${x}">${LU}<span>${x.split(' ').map(p=>{const w=ya.filter(w=>pl(p).startsWith(w)).sort((a,b)=>b.length-a.length)[0];return w?p.slice(0,w.length)+(p.length>w.length?`<b>${p.slice(w.length)}</b>`:''):`<b>${p}</b>`}).join(' ')}</span>${IZ}</button></li>`).join('');
  /* Una sola fila de filtros: primero lo que se entendió, que se puede quitar, y después cómo afinar */
  const id=[];if(ju.length>2)for(const y of SUMA){const m=lee(s.trim()+' '+y);if(m.f.length<=l.f.length||new Set(m.f.map(f=>f.k+(f.g||''))).size<m.f.length)continue;const n=filtra(B,m).ju.length;if(y==='más barato'?ju.length>3:n&&n<ju.length)id.push(y);if(id.length>3)break}
  $('bf').innerHTML=l.f.map(f=>`<button type="button" class="si" data-de="${f.de}" data-a="${f.a}"><span class="oculto">Quitar: </span>${DICE[f.k](f)}${X}</button>`).join('')+id.map(y=>`<button type="button" data-suma="${y}"><span aria-hidden="true">+</span>${y}</button>`).join('');$('bf').scrollLeft=0;
  $('bl').innerHTML=ju.map(x=>fila(x,W)).join('');
  const pr=l.w.concat(pl(s).split(/[^a-z]+/).filter(w=>w.length>3)),d=DUDA.filter(x=>pr.some(w=>x[2].test(w))).slice(0,2),ir=IR.filter(x=>pr.some(w=>x[2].test(w))),sigue=fr.length&&!ju.length,mas=obras.length||d.length||ir.length;
  $('bn').innerHTML=(l.mal.length&&ju.length?`Mostramos <b>${l.mal.map(esc).join(' ')}</b>. `:'')+(ju.length?ju.length+(ju.length===1?' producto':' productos'):mas?'Encontramos esto':sigue?'Seguí escribiendo o elegí una idea':'No encontramos un mueble así');
  $('bo').innerHTML=(mas?`${ju.length?'<h3>También te puede servir</h3>':''}<ul>${obras.map(({o})=>`<li><a href="${PRO}#${o.id}"><img src="${o.fotos[0]}" alt="" width="64" height="64"><span><b>${esc(o.nombre)}</b>Proyecto</span></a></li>`).join('')}${d.map(x=>`<li><a href="${INI}#${x[0]}"><i aria-hidden="true">?</i><span><b>${x[1]}</b>Pregunta</span></a></li>`).join('')}${ir.map(x=>`<li><a href="${x[1]}"><i>${FL}</i><span><b>${x[0]}</b></span></a></li>`).join('')}</ul>`:'')+(!ju.length&&!mas&&!sigue?`<p>Lo podemos diseñar para tu balcón.</p><div class="bz"><a class="boton" href="${Tienda.u.cotizar}">Cotizar a medida</a><a class="boton segundo" target="_blank" rel="noopener" href="${wa(`Hola, busco esto para mi balcón: ${s.trim()}`)}">Preguntar por WhatsApp</a></div>`:'')
}).catch(e=>{console.error(e);L=null;$('bi').hidden=true;$('br').hidden=false;$('bn').textContent='No pudimos cargar las ideas. Tocá Buscar en el teclado para ver los resultados.';D.dataset.simple='1'})};
const pon=t=>{q.value=t;q.focus({preventScroll:true});q.setSelectionRange(t.length,t.length);clearTimeout(orden);$('bp').scrollTop=0;return ve()};
/* Se abre en el lugar del encabezado: el campo crece desde la lupa hasta ocupar todo el ancho */
const H=document.documentElement,lu=$('lupa'),quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vv=self.visualViewport,mide=()=>D.style.setProperty('--alto',Math.round(vv?vv.height:innerHeight)+'px');
const crece=v=>{const c=$('bc').getBoundingClientRect(),r=lu.getBoundingClientRect(),y=(c.height-r.height)/2,z=`inset(${y}px ${Math.max(0,c.right-r.right)}px ${y}px ${Math.max(0,r.left-c.left)}px round 99px)`,k=[{clipPath:z},{clipPath:'inset(0 0 0 0 round 99px)'}];return $('bc').animate(v?k:k.reverse(),{duration:v?380:220,easing:'cubic-bezier(.3,.9,.2,1)'})};
const abre=()=>{D.style.setProperty('--arriba',Math.max(0,Math.round(document.querySelector('.enc').getBoundingClientRect().top))+'px');mide();D.classList.remove('sale');D.showModal();q.focus({preventScroll:true});ve();H.classList.add('mc-trabada');self.Suave?.stop();if(!quieto())crece(true)};
const cierra=()=>{if(quieto()||D.classList.contains('sale'))return D.close();D.classList.add('sale');crece(false).finished.catch(()=>{}).then(()=>D.close())};
lu.addEventListener('pointerdown',()=>carga().catch(()=>{L=null}));lu.addEventListener('click',abre);vv?.addEventListener('resize',()=>D.open&&mide());
D.addEventListener('close',()=>{D.classList.remove('sale');q.value='';H.classList.remove('mc-trabada');self.Suave?.start();lu.focus({preventScroll:true})});D.addEventListener('cancel',e=>{e.preventDefault();cierra()});
$('bv').addEventListener('click',cierra);$('bx').addEventListener('click',()=>pon(''));D.querySelector('form').addEventListener('submit',e=>D.dataset.simple&&q.value.trim()||e.preventDefault());
q.addEventListener('input',()=>{$('bx').hidden=!q.value;clearTimeout(orden);orden=setTimeout(()=>{$('bp').scrollTop=0;ve()},80)});
/* Al recorrer los resultados con el dedo se guarda el teclado */
$('bp').addEventListener('touchmove',()=>{if(document.activeElement===q)q.blur()},{passive:true});
D.addEventListener('click',e=>{if(e.target===D)return cierra();const a=e.target.closest('a'),b=e.target.closest('.bp button');
  if(a){anota();if(a.dataset.op)try{sessionStorage.setItem('elige',a.dataset.op)}catch{}if(!a.target)D.close();return}
  if(!b)return;if(b.id==='bb'){try{localStorage.removeItem('busquedas')}catch{}pon('')}else if(b.dataset.q)pon(b.dataset.q);else if(b.dataset.suma)pon(q.value.trim()+' '+b.dataset.suma);else if(b.dataset.a)pon((q.value.slice(0,b.dataset.de)+' '+q.value.slice(b.dataset.a)).replace(/\s+/g,' ').trim())});
/* Escape borra y después cierra. Enter muestra los resultados. Las flechas los recorren */
D.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();q.value?pon(''):cierra();return}const A=[...D.querySelectorAll('.bp .sg button,.bp li a')].filter(x=>x.offsetParent),i=A.indexOf(document.activeElement);
  if(e.key==='Enter'&&e.target===q&&!D.dataset.simple){e.preventDefault();clearTimeout(orden);if(!q.value.trim())return;anota();ve().then(()=>matchMedia('(hover:hover)').matches?D.querySelector('#bl a,#bo a')?.focus():q.blur())}
  else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&(i>-1||e.target===q)){e.preventDefault();const k=i+(e.key==='ArrowDown'?1:-1);k<0?q.focus():A[Math.min(k,A.length-1)]?.focus()}})}

;/* El logo se despliega como un biombo: sube cada tabla y se abre cada pliegue. Usa el mismo archivo del logo, recortado en partes, sin redibujarlo.
   Corre al entrar, al pasar el mouse y cuando se llega al pie */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.marca .logo,.pf img').forEach(img=>{
  const c=document.createElement('span');c.className='desp';img.before(c);c.append(img);
  for(let i=0;i<6;i++){const s=document.createElement('span');s.className='dp d'+i;s.setAttribute('aria-hidden','true');s.style.backgroundImage=`url("${img.src}")`;c.append(s)}
  let t;const va=()=>{if(c.classList.contains('va'))return;c.classList.add('va');clearTimeout(t);t=setTimeout(()=>c.classList.remove('va'),1500)};
  if(img.closest('.pf'))new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){va();o.disconnect()}},{threshold:.6}).observe(c);
  else{va();c.closest('.marca').addEventListener('pointerenter',e=>e.pointerType==='mouse'&&va())}});

;/* Ilustraciones en volumen: un mismo balcón que se va armando. Medidas en unidades de 2 cm.
   Iso.foto(), Iso.plano(), Iso.taller(), Iso.listo(), Iso.divisor(ancho) devuelven un SVG como texto. */
self.Iso=(()=>{
const K=.866,f=n=>+n.toFixed(1),pt=(x,y,z)=>f((x-y)*K)+' '+f((x+y)/2-z),pol=(c,...p)=>`<path class="${c}" d="M${p.map(q=>pt(...q)).join('L')}z"/>`;
const caja=(x,y,z,w,d,h,c,cl='')=>`<g class="ib ${cl}" style="--c:var(--i-${c})">${pol('it',[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h])}${pol('ii',[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h])}${pol('id',[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h])}</g>`;
const g=(cl,n,s)=>`<g class="${cl}" style="--n:${n}">${s}</g>`,R=(n,h)=>Array.from({length:n},(_,i)=>h(i)).join('');
const frente=(x,z,w,h,y,c)=>`<g style="--c:var(--i-${c})">${pol('it',[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h])}</g>`,sombra=(x,y,w,d)=>pol('is',[x,y,.1],[x+w,y,.1],[x+w,y+d,.1],[x,y+d,.1]);
const hoja=(a,l,o)=>`<path class="ih${o?' ih2':''}" transform="rotate(${a})" d="M0 0C${-l*.34} ${-l*.35} ${-l*.26} ${-l*.8} 0 ${-l}C${l*.26} ${-l*.8} ${l*.34} ${-l*.35} 0 0"/>`;
const planta=(x,y,z,s=1,c='maceta')=>{const [a,b]=pt(x,y,z).split(' ');return`<g transform="translate(${a} ${b}) scale(${s})"><g class="hojas">${[-78,-52,-26,8,34,58,82].map((r,i)=>`<g transform="translate(0 -13)">${hoja(r,i%2?25:30,i%2)}</g>`).join('')}</g><g style="--c:var(--i-${c})"><path class="it" d="M-9-14h18L6.500 1Q0 4-6.500 1z"/><ellipse class="ii" cx="0" cy="-14" rx="9" ry="3.200"/></g></g>`};
const colgante=(x,y,z,s=1)=>{const [a,b]=pt(x,y,z).split(' ');return`<g transform="translate(${a} ${b}) scale(${s})"><g style="--c:var(--i-maceta)"><path class="it" d="M-6-6H6L4 4H-4z"/></g><g class="hojas">${[-150,-120,-60,-25,20,70,115,155,180].map((r,i)=>`<g transform="translate(0 -5)">${hoja(r,i%2?13:16,i%2)}</g>`).join('')}</g></g>`};
/* El balcón vacío: piso, pared con puerta de vidrio y baranda del lado del vecino */
const base=(D=84,W=120)=>g('iz',0,caja(-4,-6,-7,W+4,D+6,7,'piso')+R(5,i=>`<path class="ij" d="M${pt(0,(i+1)*D/6,0)}L${pt(W,(i+1)*D/6,0)}"/>`)+R(6,i=>`<path class="ij" d="M${pt((i+1)*W/7,0,0)}L${pt((i+1)*W/7,D,0)}"/>`))+g('iz',1,caja(-4,-6,0,W+4,6,104,'pared')+frente(14,0,44,82,0,'marco')+frente(17,3,18.5,76,.1,'vidrio')+frente(37,3,18.5,76,.1,'vidrio')+`<path class="ibr" d="M${pt(20,.2,40)}L${pt(32,.2,66)}M${pt(41,.2,34)}L${pt(52,.2,58)}"/>`);
const baranda=(D=84,a=0)=>g('iz',2,caja(-3,a,46,3,D-a,3,'hierro')+R(Math.max(1,Math.round((D-a)/9)),i=>caja(-2,a+i*9+2,0,1.4,1.4,46,'hierro'))+caja(-3,a,0,3,D-a,2,'hierro'));
const divisor=(l,h=100,n=3)=>`<g class="idv" style="--n:${n}">${caja(-4,0,0,2.500,2.500,h,'hierro')}${R(Math.floor(h/6),i=>`<g class="il" style="--k:${i}">${caja(-2,0,i*6+1.500,2,l,4,'madera')}</g>`)}${caja(-4,l-2.500,0,2.500,2.500,h,'hierro')}</g>`;
const aire=(n=3)=>g('iz',n,caja(76,0,62,34,13,24,'aire')+`<g transform="translate(${pt(88,13.1,74)}) skewY(30) scale(.866 1)"><circle r="9.500" fill="none" stroke="var(--i-hierro)" stroke-width="1.500"/><circle r="6" fill="none" stroke="var(--i-hierro)" stroke-width="1"/><circle r="2.400" fill="var(--i-hierro)"/></g>`);
const mueble=(n,x=68,y=0,h=56)=>g('iz',n,sombra(x,y+20,48,8)+caja(x,y,0,48,20,h,'hierro')+R(5,i=>`<g class="il" style="--k:${i}">${caja(x+1.500+i*9.200,y+20,2,8,1.500,h-4,i===3?'hierro':'madera')}</g>`)+caja(x-1,y-1,h,50,24,2.500,'madera'));
const mesa=(n,x,y)=>g('iz',n,sombra(x,y,26,26)+[[1,1],[23,1],[1,23],[23,23]].map(([a,b])=>caja(x+a,y+b,0,1.800,1.800,26,'hierro')).join('')+caja(x,y,26,26,26,2.500,'madera')),banqueta=(n,x,y,h=17)=>g('iz',n,sombra(x,y,14,14)+[[1,1],[11.500,1],[1,11.500],[11.500,11.500]].map(([a,b])=>caja(x+a,y+b,0,1.400,1.400,h,'hierro')).join('')+caja(x,y,h,14,14,2.500,'acento'));
const cota=(a,b,t,dx=0,dy=0)=>{const [x1,y1]=pt(...a).split(' ').map(Number),[x2,y2]=pt(...b).split(' ').map(Number);return`<g class="ic"><path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="2.400"/><circle cx="${x2}" cy="${y2}" r="2.400"/>${t?`<g transform="translate(${f((x1+x2)/2+dx)} ${f((y1+y2)/2+dy)})"><rect x="-19" y="-8.500" width="38" height="17" rx="8.500"/><text y="4" text-anchor="middle">${t}</text></g>`:''}</g>`};
const svg=(s,cl='',vb='-84 -112 196 232')=>`<svg class="iso ${cl}" viewBox="${vb}" aria-hidden="true">${s}</svg>`;
/* El producto a escala, con una persona de 1,70 m. Medidas en cm. "esp" es el ancho que tiene la persona: se pinta en el piso y la pared */
const LIS=(x,y,z,w,h,c='madera',ult)=>{const n=Math.max(1,Math.round(w/4.700)),p=w/n;return R(n,i=>`<g class="il" style="--k:${i}">${caja(x+i*p,y,z,p-.6,1,h,ult&&i===n-1?'hierro':c)}</g>`)};
const patas=(a,p,h,x=0,y=0,g=1.300)=>[[0,0],[a-g,0],[0,p-g],[a-g,p-g]].map(([i,j])=>caja(x+i,y+j,0,g,g,h,'hierro')).join('');
const marco=(a,p,z,x=0,y=0,g=1.300)=>caja(x,y,z,a,g,g,'hierro')+caja(x,y,z,g,p,g,'hierro')+caja(x+a-g,y,z,g,p,g,'hierro')+caja(x,y+p-g,z,a,g,g,'hierro');
const mesaH=(a,p,h,x=0,y=0)=>marco(a,p,0,x,y)+patas(a,p,h,x,y)+caja(x,y,h-1.200,a,p,1.200,'hierro');
const taburete=(x,y,l=15)=>patas(l,l,36,x,y)+caja(x,y+l-1.300,10,l,1.300,1.300,'hierro')+caja(x-.5,y-.5,36,l+1,l+1,1.500,'madera');
const tabla=(a,p)=>caja(0,-1,50,a,1.500,6,'madera')+caja(0,0,48,a,p,2,'madera');
const FORMA={
guardado:(a,p,h)=>caja(0,0,0,a,p-1,h,'hierro')+LIS(0,p-1,1,a,h-2,'madera',true),
baulera:(a,p,h)=>caja(0,0,0,a,p-1,h-2,'hierro')+LIS(0,p-1,1,a,h-4,'madera',true)+caja(-.5,-.5,h-2,a+1,p+1,2,'madera'),
banqueta:a=>taburete(0,0,a),
arrime:(a,p,h)=>caja(0,0,0,a,1.300,1.300,'hierro')+caja(0,0,0,1.300,p,1.300,'hierro')+caja(0,p-1.300,0,a,1.300,1.300,'hierro')+caja(0,0,0,1.300,1.300,h,'hierro')+caja(0,p-1.300,0,1.300,1.300,h,'hierro')+caja(0,0,h-1.200,a,p,1.200,'hierro'),
mesa:(a,p,h)=>mesaH(a,p,h),
nido:()=>mesaH(25,25,25)+mesaH(20,20,20,14,24),
barra:(a,p)=>tabla(a,p),
set:(a,p)=>tabla(a,p)+taburete(a*.27-7,p+3)+taburete(a*.73-7,p+3),
cerramiento:(a,p,h)=>{const n=Math.ceil(a/75);return R(n+1,i=>caja(i*(a-2)/n,-1,0,2,2,h,'hierro'))+R(Math.max(1,Math.floor(h/5.200)),i=>`<g class="il" style="--k:${i}">${caja(0,1,i*5.200+.6,a,1,4,'madera')}</g>`)}
};
const medida=({tipo,ancho,profundidad:pr=0,alto,esp=0,cotaAlto=true,nota=''})=>{const a=ancho/2,p=pr/2,h=alto/2,e=esp/2,l=Math.max(a,e),aire=tipo==='cerramiento',bar=tipo==='barra'||tipo==='set',mal=esp&&esp<ancho;
  const W=l+50,D=Math.max(p+20,bar?46:34),H=Math.max(aire?0:h,88)+10,px=l+22,X0=-(D+4)*K,X1=(W+4)*K,Y0=-Math.max(H,98),Y1=(W+D)/2+7,w=X1-X0,k=w/168,m=k*24;
  const co=(A,B,t,dx,dy)=>{const [x1,y1]=pt(...A).split(' ').map(Number),[x2,y2]=pt(...B).split(' ').map(Number);return`<g class="ic" style="--n:9"><path style="stroke-width:${f(1.500*k)}" d="M${x1} ${y1}L${x2} ${y2}"/>${[[x1,y1],[x2,y2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${f(2.300*k)}"/>`).join('')}<g transform="translate(${f((x1+x2)/2+dx*k)} ${f((y1+y2)/2+dy*k)}) scale(${k.toFixed(3)})"><rect x="-21" y="-9" width="42" height="18" rx="9"/><text y="4" text-anchor="middle">${t} cm</text></g></g>`};
  const reja=()=>caja(-4,-3,46,W+4,2,4,'hierro')+R(Math.floor((W+2)/7),i=>caja(-3+i*7,-3,0,1.200,1.200,46,'hierro')),[qx,qy]=pt(px,6,0).split(' ');
  return svg(g('iz',0,caja(-4,-4,-6,W+4,D+4,6,'piso')+R(3,i=>`<path class="ij" d="M${pt(0,(i+1)*D/4,0)}L${pt(W,(i+1)*D/4,0)}"/>`))+g('iz',1,bar||aire?(bar?reja():''):caja(-4,-6,0,W+4,4,H,'pared'))
    +(esp?`<g class="iesp${mal?' mal':''}">${bar||aire?'':pol('',[0,-1.900,0],[e,-1.900,0],[e,-1.900,Math.min(H,Math.max(h,40)+6)],[0,-1.900,Math.min(H,Math.max(h,40)+6)])}${pol('',[0,-1,.1],[e,-1,.1],[e,p+8,.1],[0,p+8,.1])}</g>`:'')
    +g('iz ipro',3,(bar||aire?'':sombra(0,p,a+4,4))+FORMA[tipo](a,p,h))
    +(mal?`<g class="iesp mal">${pol('',[e,-1.900,0],[e,p+8,0],[e,p+8,Math.max(h,30)+6],[e,-1.900,Math.max(h,30)+6])}</g>`:'')
    +g('iz iper',6,`<ellipse class="is" cx="${f(+qx+10)}" cy="${f(+qy+5.500)}" rx="13" ry="4.500"/><path transform="matrix(.433 .25 0 .5 ${qx} ${f(qy-85)})" d="M23 .5a11.500 11.500 0 1 1 0 23a11.500 11.500 0 1 1 0-23zM13 28H33Q46 28 46 41V84a4.500 4.500 0 0 1-9 0V50h-.5V163a6 6 0 0 1-12 0V102h-3v61a6 6 0 0 1-12 0V50H9V84a4.500 4.500 0 0 1-9 0V41Q0 28 13 28z"/>`)
    +co([0,p+(tipo==='set'?21:tipo==='nido'?22:5),0],[a,p+(tipo==='set'?21:tipo==='nido'?22:5),0],ancho,-10,14)+(pr&&!aire?co([a+4,0,bar?50:0],[a+4,p,bar?50:0],pr,bar?4:14,bar?17:12):'')+(cotaAlto?co([-3,p+2,0],[-3,p+2,h],alto,-10,0):''),'quieto',[X0-m,Y0-4,w+m*1.500,Y1-Y0+m*.5+4].map(f).join(' '))};
/* Cotizador: el balcón de la persona, con una pieza por cada cosa que quiere resolver. No está a escala */
const escena=({espacio='',quiere=[],ancho='',largo='',techo='',nuevo=''}={})=>{const D=84,W=120,si=k=>quiere.includes(k),n=(k,s)=>si(k)?`<g${k===nuevo?' class="nueva"':''}>${s}</g>`:'',patio=espacio==='Patio',ter=espacio==='Terraza',otro=espacio==='Otro';
  const suelo=ter?'--i-piso:#cf9a62':patio?'--i-piso:#a9cf86':'',fondo=otro?'--i-marco:var(--i-pared);--i-vidrio:var(--i-pared)':'';
  return svg(`<g style="${suelo};${fondo}"${otro?' class="sinp"':''}>${base()}</g>`+(patio?caja(-9,-6,0,5,D+6,58,'pared'):otro?'':baranda())
   +n('privacidad',divisor(D,100,0)+colgante(0,24,84)+colgante(0,58,66,1.100))
   +(otro?'':aire(0))+n('aire',caja(72,0,56,42,16,2,'hierro')+R(9,i=>caja(72+i*4.700,15,58,3.800,1.500,30,'madera'))+caja(71,-1,88,44,19,2.500,'madera'))
   +n('guardado',mueble(0,68,0,54))+n('comer',mesa(0,50,42)+planta(63,55,28.500,.42)+banqueta(0,84,50)+banqueta(0,54,70))
   +n('otro',`<g class="fant">${caja(10,30,0,24,24,30,'acento')}</g>`)+(patio||ter?planta(12,76,0,ter?.8:1.050)+planta(112,34,0,.8):'')
   +(ter?`<g class="luces"><path d="M${pt(0,84,104)}Q${pt(50,34,58)} ${pt(118,1,99)}"/>${[.1,.3,.5,.7,.9].map(k=>{const A=pt(0,84,104).split(' '),B=pt(50,34,58).split(' '),C=pt(118,1,99).split(' '),q=n=>f((1-k)**2*A[n]+2*k*(1-k)*B[n]+k*k*C[n]);return`<circle cx="${q(0)}" cy="${q(1)+2.500}" r="2.800"/>`}).join('')}</g>`:'')
   +(ancho?cota([0,D+8,0],[W,D+8,0],ancho+' cm',-14,10):'')+(largo?cota([W+8,0,0],[W+8,D,0],largo+' cm',14,10):'')+(techo?cota([-10,D+2,0],[-10,D+2,104],techo+' cm',0,0):''),'quieto','-104 -114 236 246')};
return{medida,escena,
foto:()=>svg(base()+baranda()+aire()+g('iz',4,caja(66,8,0,16,14,14,'caja')+caja(68,9,14,12,11,10,'caja2')+planta(100,20,0,.8))+`<g class="flota"><g class="iz" style="--n:6"><g transform="translate(-26 -6) rotate(-7)"><rect x="0" y="0" width="62" height="112" rx="11" fill="var(--i-hierro)"/><rect x="3.500" y="3.500" width="55" height="105" rx="8" fill="var(--i-vidrio)"/><svg x="3.500" y="20" width="55" height="66" viewBox="-84 -112 196 232">${base()+baranda()+aire()}</svg><path class="mirilla" d="M12 34v-8h8M50 34v-8h-8M12 70v8h8M50 70v8h-8"/><circle cx="31" cy="97" r="7" fill="none" stroke="var(--i-hierro)" stroke-width="1.500"/><circle class="disparo" cx="31" cy="97" r="4.800" fill="var(--i-acento)"/><rect class="flash" x="3.500" y="3.500" width="55" height="105" rx="8" fill="#fff"/></g></g></g>`),
plano:()=>svg(base()+baranda()+`<g class="fant">${divisor(84,96)}${mueble(4)}${mesa(5,52,40)}</g>`+g('iz',7,cota([68,28,0],[116,28,0],'102 cm',-2,13))+`<g class="flota"><g class="iz" style="--n:8"><g transform="translate(-78 66)"><rect width="74" height="28" rx="14" fill="var(--i-papel)"/>${['madera','hierro','acento'].map((c,i)=>`<circle cx="${15+i*22}" cy="14" r="8" fill="var(--i-${c})"/>`).join('')}<circle class="elige" cx="15" cy="14" r="10.500" fill="none" stroke="var(--i-hierro)" stroke-width="1.800"/></g></g></g>`),
taller:()=>svg(g('iz',0,caja(-4,-4,-7,112,92,7,'piso')+sombra(16,22,66,46))+g('iz',1,[[18,20],[72,20],[18,58],[72,58]].map(([a,b])=>caja(a,b,0,4,4,16,'hierro')).join('')+caja(12,16,16,70,52,4,'madera'))+`<g class="flota">${g('iz',2,caja(20,22,20,50,18,54,'hierro'))}${R(5,i=>g('iz',3+i,`<g class="sepa" style="--k:${i}">${caja(21.500+i*9.700,54,24,8,2,48,i===3?'hierro':'madera')}</g>`))}${g('iz',8,caja(17,20,94,56,24,3,'madera'))}</g>`+g('iz',9,`<g class="chis" transform="translate(${pt(82,68,22)})">${[-70,-40,-10,20,50].map(a=>`<path transform="rotate(${a})" d="M0-5V-15"/>`).join('')}</g>`+caja(86,66,0,14,14,12,'acento'))),
listo:()=>svg(base()+divisor(84,100,2)+g('iz',4,colgante(0,22,84)+colgante(0,46,62,1.1)+colgante(0,66,88))+aire(3)+mueble(5)+mesa(6,46,38)+g('iz',7,planta(59,51,28.500,.42))+banqueta(8,80,48)+banqueta(9,50,68)+g('iz',10,planta(110,40,0,.95)+planta(16,76,0,.8,'acento'))+`<g class="luces"><path d="M${pt(0,84,104)}Q${pt(50,34,58)} ${pt(118,1,99)}"/>${[.08,.24,.4,.56,.72,.88].map((k,i)=>{const A=pt(0,84,104).split(' '),B=pt(50,34,58).split(' '),C=pt(118,1,99).split(' '),q=n=>f((1-k)**2*A[n]+2*k*(1-k)*B[n]+k*k*C[n]);return`<circle style="--k:${i}" cx="${q(0)}" cy="${q(1)+2.500}" r="2.800"/>`}).join('')}</g>`),
divisor:cm=>{const l=cm/2;return svg(base(96,96)+baranda(96)+(l>0?divisor(l,120,0):'')+colgante(0,l*.3,96,1.1)+(cm>70?colgante(0,l*.72,66,1.2):'')+mesa(0,42,44)+g('iz',0,planta(54,56,28.500,.42))+banqueta(0,74,56)+planta(84,20,0,1)+cota([-6,0,126],[-6,l,126],'',0,0)+cota([-6,l+7,0],[-6,l+7,120],'240 cm',0,0)+`<g class="ic" transform="translate(${pt(-6,l/2,138)})"><rect x="-19" y="-8.500" width="38" height="17" rx="8.500"/><text y="4" text-anchor="middle">${cm} cm</text></g>`,'quieto','-108 -152 206 262')}
}})();

;/* Carrusel único del sitio: desliza con el dedo, avisa cuál está al centro, muestra el avance y puede pasar solo.
   <div data-carrusel="auto"> con hijos. Se detiene apenas la persona lo toca. */
self.Carrusel=(()=>{const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,hechos=new WeakSet();
const arma=R=>{if(hechos.has(R)||!R.children.length)return;hechos.add(R);const auto=R.dataset.carrusel==='auto'&&!quieto,L=[...R.children];let i=0,mano=false,ve=false,t,cuadro=0;
  const pie=document.createElement('div');pie.className='avance';pie.innerHTML=`<span aria-hidden="true"><i></i></span><button type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg></button><button type="button" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`;R.after(pie);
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
const todo=()=>document.querySelectorAll('[data-carrusel]').forEach(R=>R.querySelector('.base')||arma(R));Tienda.listo(()=>{todo();new MutationObserver(todo).observe(document.querySelector('main')||document.body,{childList:true,subtree:true})});return todo})();

;/* Calculador de envío y medios de pago. Van juntos porque son las dos dudas antes de comprar.
   Logos: Simple Icons, licencia CC0. Cada marca es de su dueño */
(()=>{
const LOGO={"Visa": "M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z", "Mastercard": "M11.343 18.031c.058.049.12.098.181.146-1.177.783-2.59 1.238-4.107 1.238C3.32 19.416 0 16.096 0 12c0-4.095 3.32-7.416 7.416-7.416 1.518 0 2.931.456 4.105 1.238-.06.051-.12.098-.165.15C9.6 7.489 8.595 9.688 8.595 12c0 2.311 1.001 4.51 2.748 6.031zm5.241-13.447c-1.52 0-2.931.456-4.105 1.238.06.051.12.098.165.15C14.4 7.489 15.405 9.688 15.405 12c0 2.31-1.001 4.507-2.748 6.031-.058.049-.12.098-.181.146 1.177.783 2.588 1.238 4.107 1.238C20.68 19.416 24 16.096 24 12c0-4.094-3.32-7.416-7.416-7.416zM12 6.174c-.096.075-.189.15-.28.231C10.156 7.764 9.169 9.765 9.169 12c0 2.236.987 4.236 2.551 5.595.09.08.185.158.28.232.096-.074.189-.152.28-.232 1.563-1.359 2.551-3.359 2.551-5.595 0-2.235-.987-4.236-2.551-5.595-.09-.08-.184-.156-.28-.231z", "American Express": "M16.015 14.378c0-.32-.135-.496-.344-.622-.21-.12-.464-.135-.81-.135h-1.543v2.82h.675v-1.027h.72c.24 0 .39.024.478.125.12.13.104.38.104.55v.35h.66v-.555c-.002-.25-.017-.376-.108-.516-.06-.08-.18-.18-.33-.234l.02-.008c.18-.072.48-.297.48-.747zm-.87.407l-.028-.002c-.09.053-.195.058-.33.058h-.81v-.63h.824c.12 0 .24 0 .33.05.098.048.156.147.15.255 0 .12-.045.215-.134.27zM20.297 15.837H19v.6h1.304c.676 0 1.05-.278 1.05-.884 0-.28-.066-.448-.187-.582-.153-.133-.392-.193-.73-.207l-.376-.015c-.104 0-.18 0-.255-.03-.09-.03-.15-.105-.15-.21 0-.09.017-.166.09-.21.083-.046.177-.066.272-.06h1.23v-.602h-1.35c-.704 0-.958.437-.958.84 0 .9.776.855 1.407.87.104 0 .18.015.225.06.046.03.082.106.082.18 0 .077-.035.15-.08.18-.06.053-.15.07-.277.07zM0 0v10.096L.81 8.22h1.75l.225.464V8.22h2.043l.45 1.02.437-1.013h6.502c.295 0 .56.057.756.236v-.23h1.787v.23c.307-.17.686-.23 1.12-.23h2.606l.24.466v-.466h1.918l.254.465v-.466h1.858v3.948H20.87l-.36-.6v.585h-2.353l-.256-.63h-.583l-.27.614h-1.213c-.48 0-.84-.104-1.08-.24v.24h-2.89v-.884c0-.12-.03-.12-.105-.135h-.105v1.036H6.067v-.48l-.21.48H4.69l-.202-.48v.465H2.235l-.256-.624H1.4l-.256.624H0V24h23.786v-7.108c-.27.135-.613.18-.973.18H21.09v-.255c-.21.165-.57.255-.914.255H14.71v-.9c0-.12-.018-.12-.12-.12h-.075v1.022h-1.8v-1.066c-.298.136-.643.15-.928.136h-.214v.915h-2.18l-.54-.617-.57.6H4.742v-3.93h3.61l.518.602.554-.6h2.412c.28 0 .74.03.942.225v-.24h2.177c.202 0 .644.045.903.225v-.24h3.265v.24c.163-.164.508-.24.803-.24h1.89v.24c.194-.15.464-.24.84-.24h1.176V0H0zM21.156 14.955c.004.005.006.012.01.016.01.01.024.01.032.02l-.042-.035zM23.828 13.082h.065v.555h-.065zM23.865 15.03v-.005c-.03-.025-.046-.048-.075-.07-.15-.153-.39-.215-.764-.225l-.36-.012c-.12 0-.194-.007-.27-.03-.09-.03-.15-.105-.15-.21 0-.09.03-.16.09-.204.076-.045.15-.05.27-.05h1.223v-.588h-1.283c-.69 0-.96.437-.96.84 0 .9.78.855 1.41.87.104 0 .18.015.224.06.046.03.076.106.076.18 0 .07-.034.138-.09.18-.045.056-.136.07-.27.07h-1.288v.605h1.287c.42 0 .734-.118.9-.36h.03c.09-.134.135-.3.135-.523 0-.24-.045-.39-.135-.526zM18.597 14.208v-.583h-2.235V16.458h2.235v-.585h-1.57v-.57h1.533v-.584h-1.532v-.51M13.51 8.787h.685V11.6h-.684zM13.126 9.543l-.007.006c0-.314-.13-.5-.34-.624-.217-.125-.47-.135-.81-.135H10.43v2.82h.674v-1.034h.72c.24 0 .39.03.487.12.122.136.107.378.107.548v.354h.677v-.553c0-.25-.016-.375-.11-.516-.09-.107-.202-.19-.33-.237.172-.07.472-.3.472-.75zm-.855.396h-.015c-.09.054-.195.056-.33.056H11.1v-.623h.825c.12 0 .24.004.33.05.09.04.15.128.15.25s-.047.22-.134.266zM15.92 9.373h.632v-.6h-.644c-.464 0-.804.105-1.02.33-.286.3-.362.69-.362 1.11 0 .512.123.833.36 1.074.232.238.645.31.97.31h.78l.255-.627h1.39l.262.627h1.36v-2.11l1.272 2.11h.95l.002.002V8.786h-.684v1.963l-1.18-1.96h-1.02V11.4L18.11 8.744h-1.004l-.943 2.22h-.3c-.177 0-.362-.03-.468-.134-.125-.15-.186-.36-.186-.662 0-.285.08-.51.194-.63.133-.135.272-.165.516-.165zm1.668-.108l.464 1.118v.002h-.93l.466-1.12zM2.38 10.97l.254.628H4V9.393l.972 2.205h.584l.973-2.202.015 2.202h.69v-2.81H6.118l-.807 1.904-.876-1.905H3.343v2.663L2.205 8.787h-.997L.01 11.597h.72l.26-.626h1.39zm-.688-1.705l.46 1.118-.003.002h-.915l.457-1.12zM11.856 13.62H9.714l-.85.923-.825-.922H5.346v2.82H8l.855-.932.824.93h1.302v-.94h.838c.6 0 1.17-.164 1.17-.945l-.006-.003c0-.78-.598-.93-1.128-.93zM7.67 15.853l-.014-.002H6.02v-.557h1.47v-.574H6.02v-.51H7.7l.733.82-.764.824zm2.642.33l-1.03-1.147 1.03-1.108v2.253zm1.553-1.258h-.885v-.717h.885c.24 0 .42.098.42.344 0 .243-.15.372-.42.372zM9.967 9.373v-.586H7.73V11.6h2.237v-.58H8.4v-.564h1.527V9.88H8.4v-.507", "Mercado Pago": "M11.115 16.479a.93.927 0 0 1-.939-.886c-.002-.042-.006-.155-.103-.155-.04 0-.074.023-.113.059-.112.103-.254.206-.46.206a.816.814 0 0 1-.305-.066c-.535-.214-.542-.578-.521-.725.006-.038.007-.08-.02-.11l-.032-.03h-.034c-.027 0-.055.012-.093.039a.788.786 0 0 1-.454.16.7.699 0 0 1-.253-.05c-.708-.27-.65-.928-.617-1.126.005-.041-.005-.072-.03-.092l-.05-.04-.047.043a.728.726 0 0 1-.505.203.73.728 0 0 1-.732-.725c0-.4.328-.722.732-.722.364 0 .675.27.721.63l.026.195.11-.165c.01-.018.307-.46.852-.46.102 0 .21.016.316.05.434.13.508.52.519.68.008.094.075.1.09.1.037 0 .064-.024.083-.045a.746.744 0 0 1 .54-.225c.128 0 .263.03.402.09.69.293.379 1.158.374 1.167-.058.144-.061.207-.005.244l.027.013h.02c.03 0 .07-.014.134-.035.093-.032.235-.08.367-.08a.944.942 0 0 1 .94.93.936.934 0 0 1-.94.928zm7.302-4.171c-1.138-.98-3.768-3.24-4.481-3.77-.406-.302-.685-.462-.928-.533a1.559 1.554 0 0 0-.456-.07c-.182 0-.376.032-.58.095-.46.145-.918.505-1.362.854l-.023.018c-.414.324-.84.66-1.164.73a1.986 1.98 0 0 1-.43.049c-.362 0-.687-.104-.81-.258-.02-.025-.007-.066.04-.125l.008-.008 1-1.067c.783-.774 1.525-1.506 3.23-1.545h.085c1.062 0 2.12.469 2.24.524a7.03 7.03 0 0 0 3.056.724c1.076 0 2.188-.263 3.354-.795a9.135 9.11 0 0 0-.405-.317c-1.025.44-2.003.66-2.946.66-.962 0-1.925-.229-2.858-.68-.05-.022-1.22-.567-2.44-.57-.032 0-.065 0-.096.002-1.434.033-2.24.536-2.782.976-.528.013-.982.138-1.388.25-.361.1-.673.186-.979.185-.125 0-.35-.01-.37-.012-.35-.01-2.115-.437-3.518-.962-.143.1-.28.203-.415.31 1.466.593 3.25 1.053 3.812 1.089.157.01.323.027.491.027.372 0 .744-.103 1.104-.203.213-.059.446-.123.692-.17l-.196.194-1.017 1.087c-.08.08-.254.294-.14.557a.705.703 0 0 0 .268.292c.243.162.677.27 1.08.271.152 0 .297-.015.43-.044.427-.095.874-.448 1.349-.82.377-.296.913-.672 1.323-.782a1.494 1.49 0 0 1 .37-.05.611.61 0 0 1 .095.005c.27.034.533.125 1.003.472.835.62 4.531 3.815 4.566 3.846.002.002.238.203.22.537-.007.186-.11.352-.294.466a.902.9 0 0 1-.484.15.804.802 0 0 1-.428-.124c-.014-.01-1.28-1.157-1.746-1.543-.074-.06-.146-.115-.22-.115a.122.122 0 0 0-.096.045c-.073.09.01.212.105.294l1.48 1.47c.002 0 .184.17.204.395.012.244-.106.447-.35.606a.957.955 0 0 1-.526.171.766.764 0 0 1-.42-.127l-.214-.206a21.035 20.978 0 0 0-1.08-1.009c-.072-.058-.148-.112-.221-.112a.127.127 0 0 0-.094.038c-.033.037-.056.103.028.212a.698.696 0 0 0 .075.083l1.078 1.198c.01.01.222.26.024.511l-.038.048a1.18 1.178 0 0 1-.1.096c-.184.15-.43.164-.527.164a.8.798 0 0 1-.147-.012c-.106-.018-.178-.048-.212-.089l-.013-.013c-.06-.06-.602-.609-1.054-.98-.059-.05-.133-.11-.21-.11a.128.128 0 0 0-.096.042c-.09.096.044.24.1.293l.92 1.003a.204.204 0 0 1-.033.062c-.033.044-.144.155-.479.196a.91.907 0 0 1-.122.007c-.345 0-.712-.164-.902-.264a1.343 1.34 0 0 0 .13-.576 1.368 1.365 0 0 0-1.42-1.357c.024-.342-.025-.99-.697-1.274a1.455 1.452 0 0 0-.575-.125c-.146 0-.287.025-.42.075a1.153 1.15 0 0 0-.671-.564 1.52 1.515 0 0 0-.494-.085c-.28 0-.537.08-.767.242a1.168 1.165 0 0 0-.903-.43 1.173 1.17 0 0 0-.82.335c-.287-.217-1.425-.93-4.467-1.613a17.39 17.344 0 0 1-.692-.189 4.822 4.82 0 0 0-.077.494l.67.157c3.108.682 4.136 1.391 4.309 1.525a1.145 1.142 0 0 0-.09.442 1.16 1.158 0 0 0 1.378 1.132c.096.467.406.821.879 1.003a1.165 1.162 0 0 0 .415.08c.09 0 .179-.012.266-.034.086.22.282.493.722.668a1.233 1.23 0 0 0 .457.094c.122 0 .241-.022.355-.063a1.373 1.37 0 0 0 1.269.841c.37.002.726-.147.985-.41.221.121.688.341 1.163.341.06 0 .118-.002.175-.01.47-.059.689-.24.789-.382a.571.57 0 0 0 .048-.078c.11.032.234.058.373.058.255 0 .501-.086.75-.265.244-.174.418-.424.444-.637v-.01c.083.017.167.026.251.026.265 0 .527-.082.773-.242.48-.31.562-.715.554-.98a1.28 1.279 0 0 0 .978-.194 1.04 1.04 0 0 0 .502-.808 1.088 1.085 0 0 0-.16-.653c.804-.342 2.636-1.003 4.795-1.483a4.734 4.721 0 0 0-.067-.492 27.742 27.667 0 0 0-5.049 1.62zm5.123-.763c0 4.027-5.166 7.293-11.537 7.293-6.372 0-11.538-3.266-11.538-7.293 0-4.028 5.165-7.293 11.539-7.293 6.371 0 11.537 3.265 11.537 7.293zm.46.004c0-4.272-5.374-7.755-12-7.755S.002 7.277.002 11.55L0 12.004c0 4.533 4.695 8.203 11.999 8.203 7.347 0 12-3.67 12-8.204z"},esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MEDIOS='Visa | Mastercard | American Express | Cabal | Naranja | Mercado Pago | Pago Fácil | Rapipago | Transferencia';
const fila=l=>`<ul class="medios" aria-label="Medios de pago">${(l||MEDIOS).split('|').map(x=>x.trim()).filter(Boolean).map(x=>`<li>${LOGO[x]?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGO[x]}"/></svg><span${x==='Mercado Pago'?'':' class="oculto"'}>${esc(x)}</span>`:esc(x)}</li>`).join('')}</ul>`;
self.Pagos=(t,l)=>`<div class="pagos">${t?`<p>${esc(t)}</p>`:''}${fila(l)}</div>`;
document.querySelectorAll('[data-pagos-aca]').forEach(e=>e.innerHTML=Pagos());

const guardado=()=>{try{return localStorage.getItem('cp')||''}catch{return''}},guarda=v=>{try{localStorage.setItem('cp',v)}catch{}};let n=0;
/* Pide a Tiendanube las opciones para ese código postal. Devuelve [{n:nombre,f:cuándo llega,c:costo}] */
const pide=async(cp,d)=>{const q=new URLSearchParams({cep:cp});if(d.v&&/^\d+$/.test(d.v)){q.set('variant_id',d.v);q.set('quantity',1);q.set('originShippingCalculation','productDetail')}else q.set('originShippingCalculation','cart');
  const r=await fetch(self.urls?.shippingUrl||'/envio/',{method:'POST',credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'},body:q});if(!r.ok)throw 0;const j=await r.json();if(!j.success){if(j.error==='invalid-zipcode')return'mal';throw 0}
  const L=[...new DOMParser().parseFromString(j.html||'','text/html').querySelectorAll('input[data-cost][data-name]')].map(i=>{const m=/^(.*?)(?:\s+-\s+(Lleg.*|Retir.*))?$/.exec(i.dataset.name.trim());return{n:m[1],f:m[2]||'',c:i.dataset.cost.trim()||'A convenir'}});return L.length?L:`No hay envíos automáticos al ${cp}.`};
const html=(d={})=>{const i='cp'+ ++n;return`<form class="envio" novalidate data-v="" data-instala="${esc(d.instala||'')}" data-nombre="${esc(d.nombre||'')}"><label for="${i}">Calculá tu envío</label><div class="en-c"><input id="${i}" name="cp" inputmode="numeric" autocomplete="postal-code" maxlength="8" placeholder="Código postal" value="${esc(guardado())}" aria-describedby="${i}r"><button class="boton segundo">Calcular</button></div><div class="en-r" id="${i}r" role="status"></div></form>`};
document.addEventListener('submit',async e=>{const f=e.target.closest?.('form.envio');if(!f)return;e.preventDefault();const q=f.elements.cp,r=f.querySelector('.en-r'),b=f.querySelector('button'),cp=q.value.replace(/\D/g,'');
  const mal=t=>{q.setAttribute('aria-invalid','true');r.innerHTML=`<p class="en-m">${t}</p>`;q.focus({preventScroll:true})};
  if(cp.length!==4)return mal('Poné los 4 números de tu código postal.');q.removeAttribute('aria-invalid');if(b.dataset.espera)return;b.dataset.espera='1';b.textContent='Calculando';
  const wa=`<a href="https://wa.me/${self.Tienda?.num||'541158580495'}?text=${encodeURIComponent(`Hola, ¿cuánto sale el envío${f.dataset.nombre?' de '+f.dataset.nombre:''} al código postal ${cp}?`)}">Consultar por WhatsApp</a>`;
  try{const o=await pide(cp,f.dataset);if(o==='mal')mal('No encontramos ese código postal. ¿Está bien escrito?');else{guarda(cp);r.innerHTML=typeof o==='string'?`<p>${esc(o)} ${wa}</p>`:`<ul>${o.map(x=>`<li><span>${esc(x.n)}${x.f?`<small>${esc(x.f)}</small>`:''}</span><b>${esc(x.c)}</b></li>`).join('')}</ul>`}}
  catch{r.innerHTML=`<p>No pudimos calcularlo ahora. ${wa}</p>`}finally{delete b.dataset.espera;b.textContent='Calcular'}});
/* Si cambia lo elegido, el cálculo anterior ya no vale */
const variante=(f,v)=>{if(!f||f.dataset.v===v)return;f.dataset.v=v;f.querySelector('.en-r').innerHTML=''};
self.Envio={html,variante}})();

;/* Escenas con GSAP. Se llama una vez por página o ruta: Esc().
   Si GSAP no carga o la persona pidió menos movimiento, Esc no existe y todo se ve quieto y completo. */
if(self.gsap&&self.ScrollTrigger&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
gsap.registerPlugin(ScrollTrigger,...[self.SplitText,self.DrawSVGPlugin].filter(Boolean));
ScrollTrigger.config({ignoreMobileResize:true});gsap.defaults({ease:'expo.out',duration:1.2});
/* Desplazamiento suave con mouse. En el teléfono manda el del sistema, que ya es suave */
if(self.Lenis&&matchMedia('(hover:hover)').matches){const l=self.Suave=new Lenis({lerp:.1,virtualScroll:({event:e})=>!(e.type==='wheel'&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))),anchors:{offset:-88}});new MutationObserver(()=>{const b=getComputedStyle(document.body).overflowY==='hidden'||document.body.classList.contains('modal-active');b?l.stop():document.documentElement.classList.contains('mc-trabada')||document.documentElement.classList.contains('mc-menu')||l.start()}).observe(document.body,{attributeFilter:['class','style']});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
self.Esc=(()=>{let ctx,ojos=[];
  const T=(q,r=document)=>[...r.querySelectorAll(q)],U=(q,r=document)=>r.querySelector(q);
  /* Entradas con IntersectionObserver: no se desacomodan cuando un filtro cambia el alto de la página */
  const entra=(els,hacer,m='0px 0px -12% 0px')=>{if(!els.length)return;const o=new IntersectionObserver(L=>{const v=L.filter(x=>x.isIntersecting).map(x=>x.target);if(!v.length)return;v.forEach(e=>o.unobserve(e));ctx.add(()=>hacer(v))},{rootMargin:m});els.forEach(e=>o.observe(e));ojos.push(o)};

  /* Título: cada renglón sube desde su línea de piso */
  const titulo=(e,delay=0)=>{if(!self.SplitText||!e.offsetParent)return gsap.set(e,{visibility:'visible',opacity:1});gsap.set(e,{visibility:'visible',opacity:1});
    let s=SplitText.create(e,{type:'lines',mask:'lines',linesClass:'ren'});return gsap.from(s.lines,{yPercent:112,duration:1.4,ease:'expo.out',stagger:.12,delay,onComplete:()=>s.revert()})};
  const cuenta=(t,tl,en)=>{const m=t.textContent.match(/^(\d+) cm$/);if(!m)return;const o={v:0};tl.to(o,{v:+m[1],duration:.9,ease:'power2.out',onUpdate:()=>t.textContent=Math.round(o.v)+' cm'},en)};
  /* Dibujo: primero la persona, después el hierro, los listones de a uno y al final las cotas */
  const construye=(svg,{rapido=false}={})=>{const l=T('.linea,.ln',svg).filter(e=>!e.closest('#den')),h=T('.hierro,#hoja>rect:first-child',svg),w=T('.madera,#hoja>rect:not(:first-child)',svg),c=T('.cota,.co',svg),x=T('text',svg),den=U('#den',svg),tl=gsap.timeline();
    if(den)tl.set(den,{autoAlpha:0},0);
    if(l.length&&self.DrawSVGPlugin)tl.from(l,{drawSVG:0,duration:rapido?.6:1.2,ease:'power2.inOut'},0);
    if(h.length)tl.from(h,{scaleY:0,transformOrigin:'50% 100%',duration:.6,stagger:.04},rapido?0:.25);
    if(w.length)tl.from(w,{scaleY:0,transformOrigin:'50% 100%',duration:.55,stagger:{amount:rapido?.3:.55}},rapido?.1:.4);
    if(c.length&&self.DrawSVGPlugin)tl.from(c,{drawSVG:'50% 50%',duration:.7,ease:'power2.inOut'},rapido?.3:.8);
    x.forEach(t=>{tl.from(t,{opacity:0,duration:.3},rapido?.4:.9);cuenta(t,tl,rapido?.4:.9)});if(den)tl.set(den,{autoAlpha:1});return tl};

  /* Tarjetas: la foto se destapa desde el piso y el plano se dibuja encima */
  /* La tarjeta aparece entera y en su lugar: foto, texto y botones juntos, y toda la fila a la vez. Solo la foto se acerca adentro de su marco */
  const tarjetas=(els,delay=0)=>{if(!els.length)return;const im=els.flatMap(e=>T('.foto>img',e)),bo=els.flatMap(e=>e.parentNode.matches('.of')?T('.mas,.colo',e.parentNode):[]);gsap.set(els,{visibility:'visible'});
    gsap.fromTo(els.concat(bo),{opacity:0},{opacity:1,duration:.6,ease:'power2.out',delay,clearProps:'opacity'});
    gsap.from(im,{scale:1.12,duration:1.3,ease:'power3.out',delay,clearProps:'transform'})};

  /* ---------- Inicio ---------- */
  const inicio=()=>{const port=U('#port');if(!port&&!Tienda.inicio)return;const mm=gsap.matchMedia();
    /* Portada: entra el texto y, al bajar, la portada se achica como una tarjeta */
    if(port){const h=U('h1',port);gsap.set(h,{visibility:'visible',opacity:1});gsap.from(T('h1>span[aria-hidden]',port),{y:70,opacity:0,stagger:.09,delay:.1,clearProps:'transform,opacity'});gsap.from(T('.hb>*',port),{y:36,opacity:0,stagger:.1,delay:.45,clearProps:'transform,opacity'});
    gsap.fromTo(port,{clipPath:'inset(0% 0% 0% 0% round 0px)'},{clipPath:'inset(0% 3% 4% 3% round 34px)',ease:'none',scrollTrigger:{trigger:port,start:'top top+=90',end:'bottom 25%',scrub:true}})}
    /* La cinta corre sola. Al deslizar acelera, y vuelve a su ritmo */
    const ci=U('.cinta p'),an=ci?.getAnimations?.()[0];if(an){const v={r:1};ScrollTrigger.create({trigger:'.cinta',start:'top bottom',end:'bottom top',onUpdate:s=>{gsap.killTweensOf(v);v.r=Math.min(5,1+Math.abs(s.getVelocity())/500);an.updatePlaybackRate(v.r);gsap.to(v,{r:1,duration:1.2,ease:'power2.out',onUpdate:()=>an.updatePlaybackRate(v.r)})}})}
    const ri=U('#riel');ri&&entra([ri],()=>gsap.from(T('.of',ri),{x:80,opacity:0,duration:.9,clearProps:'transform,opacity'}),'0px 0px 10% 0px');
    /* La puerta se abre y vuelve a la mitad una sola vez, para mostrar que se puede mover. Si la persona la toca, manda ella */
    const cr=U('#cr');if(cr){const pon=v=>{cr.value=v;cr.dispatchEvent(new Event('input'))};let gesto;['pointerdown','keydown'].forEach(n=>cr.addEventListener(n,()=>gesto?.kill()));
    pon(0);entra([U('#c')],()=>{const o={v:0};gesto=gsap.timeline({onUpdate:()=>pon(o.v)}).to(o,{v:92,duration:1.5,ease:'power3.inOut'},.2).to(o,{v:50,duration:1.1,ease:'power3.inOut'},'+=.35')},'0px 0px -30% 0px')}
    /* Proceso: las hojas entran de costado, una atrás de otra */
    const H=T('.pila li');if(H.length)gsap.set(H,{x:140,opacity:0});H.length&&entra([U('.pila')],()=>gsap.to(H,{x:0,opacity:1,duration:.9,clearProps:'transform,opacity'}),'0px 0px -8% 0px');
    /* El divisor crece hasta su medida, con el mismo control que usa la persona */
    const ra=U('#ra');if(ra){const mide=v=>{const n=Math.round(v/5)*5;if(+ra.value===n)return;ra.value=n;ra.dispatchEvent(new Event('input',{bubbles:true}))};let crece;['pointerdown','keydown'].forEach(n=>ra.addEventListener(n,()=>crece?.kill()));mide(30);
    entra([U('#z')],()=>{const o={v:30};crece=gsap.to(o,{v:120,duration:1.6,ease:'power2.inOut',onUpdate:()=>mide(o.v)})},'0px 0px -20% 0px')}
    const rs=T('.rs-t');if(rs.length)gsap.set(rs,{y:70,opacity:0});rs.length&&entra([U('.res-l')],()=>gsap.to(rs,{y:0,opacity:1,duration:.9,clearProps:'transform,opacity'}),'0px 0px 5% 0px');
    /* Quién lo hace: la frase se enciende al leerla */
    const fr=U('.est h2');if(fr&&self.SplitText){const s=SplitText.create(fr,{type:'words'});gsap.fromTo(s.words,{opacity:.72},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:fr,start:'top 85%',end:'bottom 60%',scrub:1}})}};
  /* ---------- Tienda, ficha, proyectos ---------- */
  const resto=()=>{if(U('#port')||Tienda.inicio)return;const m=U('#main');if(!m)return;const h1=U('h1',m);if(h1)titulo(h1);
    const sub=T('.cab p,.barra>*,.dat>:not(h1):not([hidden]),.obra .tt>:not(h1),.est-c>div:first-child>:not(h1),.gra label,.men,.rs li',m).filter(e=>e.offsetParent&&e.getBoundingClientRect().top<innerHeight);
    if(sub.length)gsap.from(sub,{y:22,opacity:0,duration:.6,stagger:{amount:Math.min(.4,sub.length*.05)},delay:.1,clearProps:'transform,opacity'});
    const z=U('.med .z svg.dibujo',m);if(z){gsap.set(z,{opacity:0});entra([U('.med .z')],()=>{gsap.set(z,{opacity:1});construye(z)},'0px 0px -25% 0px')}
    const ma=T('.ma',m);if(ma.length){gsap.set(ma.map(d=>U('img',d)),{clipPath:'inset(100% 0% 0% 0%)'});entra(ma,v=>{gsap.to(v.map(d=>U('img',d)),{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power4.out'});gsap.from(v.flatMap(d=>T('h3,p',d)),{opacity:0,delay:.3})})}
    const zi=U('.med .z',m);if(zi&&!z){gsap.set(zi,{opacity:0,y:70,scale:.94});entra([zi],()=>gsap.to(zi,{opacity:1,y:0,scale:1,duration:1.3,clearProps:'transform,opacity'}),'0px 0px -5% 0px')}
    const he=T('.hecho li',m);if(he.length){gsap.set(he,{opacity:0,x:50});entra([U('.hecho ul',m)],()=>{gsap.to(he,{opacity:1,x:0,stagger:.12,clearProps:'transform,opacity'});if(self.DrawSVGPlugin)gsap.from(T('.hecho path',m),{drawSVG:0,duration:.7,stagger:.12,delay:.25,ease:'power2.out'})})}
    const ob=T('.obr .riel img',m);if(ob.length){gsap.set(ob,{opacity:0,x:80});entra([U('.obr .riel')],()=>gsap.to(ob,{x:0,opacity:1,clearProps:'transform'}))}
    /* Proyectos: la puerta se abre a medida que se baja, y aparecen los sellos con lo que había adentro */
    const tel=U('.tel',m);if(tel){const p=U('.tel-p',tel),s=T('.tel h1 span',m),se=T('.sello',tel);document.documentElement.classList.add('mc-mueve');const an=innerWidth>860?.012:0;
      gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:tel,start:'top 88px',end:'bottom bottom',scrub:.6}}).fromTo(p,{'--p':'0%'},{'--p':'100%',duration:.62},.06).fromTo(p,{scale:.86},{scale:1,duration:.7},0).fromTo(s[0],{x:0},{x:-innerWidth*an,duration:.7},0).fromTo(s[1],{x:0},{x:innerWidth*an,duration:.7},0)
        .fromTo(se,{scale:0,rotation:-90},{scale:1,rotation:0,duration:.16,stagger:.13,ease:'back.out(1.8)'},.4)}
    T('.obra .comp',m).forEach(c=>{const i=U('input',c),pon=v=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))};let g;['pointerdown','keydown'].forEach(n=>i.addEventListener(n,()=>g?.kill()));pon(0);entra([c],()=>{const o={v:0};g=gsap.timeline({onUpdate:()=>pon(o.v)}).to(o,{v:94,duration:1.5,ease:'power3.inOut'},.25).to(o,{v:56,duration:1.1,ease:'power3.inOut'},'+=.5')},'0px 0px -30% 0px')});
    const pj=T('.pj',m);if(pj.length){gsap.set(pj,{opacity:0,x:120});entra([U('.pjs')],()=>gsap.to(pj,{opacity:1,x:0,duration:.9,clearProps:'transform,opacity'}))}};

  const comun=()=>{const m=document.querySelector('main');if(!U('.mc',m))return;
    const ab=T('.abani img',m);if(ab.length){gsap.set(ab,{x:i=>[160,0,-160][i],rotation:i=>[14,0,-14][i],opacity:0});entra([U('.abani',m)],()=>gsap.to(ab,{x:0,rotation:0,opacity:1,duration:1.4,stagger:.08,clearProps:'transform,opacity'}))}
    const zs=T('.zz .sello',m);if(zs.length){gsap.set(zs,{scale:0,rotation:-90});entra([U('.zz',m)],()=>gsap.to(zs,{scale:1,rotation:0,duration:.8,delay:.5,stagger:.2,ease:'back.out(1.8)',clearProps:'transform'}),'0px 0px -20% 0px')}
    const h=T('main .mc h2').filter(e=>!e.closest('.est,.pila,.pj,.obra,.fin-c,.base')&&e.offsetParent);gsap.set(h,{opacity:0});entra(h,v=>v.forEach(e=>titulo(e)),'0px 0px 2% 0px');
    const ri=T('main .mc .riel').filter(r=>r.children.length&&!r.closest('.obr')&&!U('.base',r));ri.forEach(r=>{gsap.set(r.children,{opacity:0,x:90});entra([r],()=>gsap.to(r.children,{opacity:1,x:0,duration:.9,clearProps:'transform,opacity'}),'0px 0px 8% 0px')});
    const t=T('main .mc .tarjeta').filter(x=>!x.closest('.riel'));gsap.set(t,{opacity:0});entra(t,v=>tarjetas(v),'0px 0px 12% 0px');
    const vi=T('.vids');if(vi.length){const L=T('.vid');gsap.set(L,{y:60,opacity:0});entra(vi,()=>gsap.to(L,{y:0,opacity:1,duration:.9,clearProps:'transform,opacity'}),'0px 0px 15% 0px')}
    const p=T('.preg details');if(p.length){gsap.set(p,{opacity:0,y:50,scale:.96});entra(p,v=>gsap.to(v,{opacity:1,y:0,scale:1,stagger:.07,duration:.9,clearProps:'transform,opacity'}),'0px 0px 4% 0px')}};
  const limpia=()=>{document.documentElement.classList.remove('mc-mueve');ojos.forEach(o=>o.disconnect());ojos=[];ctx?.revert();ctx=null};
  const Esc=volver=>{limpia();if(volver)return;ctx=gsap.context(()=>{});ctx.add(()=>{inicio();resto();comun()});document.documentElement.classList.remove('mc-mov')};
  /* Productos que llegan después de cargar la página */
  Esc.tarjetas=raiz=>{if(!ctx)return;ctx.add(()=>{const t=T('.tarjeta',raiz);gsap.set(t,{opacity:0});entra(t,v=>tarjetas(v),'0px 0px 12% 0px')});ScrollTrigger.refresh()};
  /* Telón: los listones cierran la página que dejás y se abren en la que llegás */
  const telon=()=>{const t=document.createElement('div');t.className='telon';t.setAttribute('aria-hidden','true');t.innerHTML='<i></i>';Tienda.capa().append(t);return t};
  const cierra=t=>gsap.fromTo(t.children,{yPercent:110},{yPercent:0,duration:.6,ease:'expo.inOut'});
  const abreT=t=>gsap.to(t.children,{yPercent:-110,duration:.8,ease:'expo.inOut',onComplete:()=>t.remove()});
  Esc.cambia=(pinta,sigue)=>{const t=telon();cierra(t).then(()=>{if(sigue())pinta();abreT(t)})};
  Esc.paso=(el,d)=>gsap.from(el,{x:d*56,opacity:0,duration:.45,clearProps:'transform,opacity'});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    const u=new URL(a.href);if(u.origin!==location.origin||u.pathname===location.pathname||!/(\/|\.html)$/.test(u.pathname)||/\/(comprar|checkout|account|admin)/.test(u.pathname))return;
    e.preventDefault();try{sessionStorage.setItem('telon','1')}catch{}const va=()=>{location.href=a.href};const s=setTimeout(va,900);cierra(telon()).then(()=>{clearTimeout(s);va()})});
  /* Al volver con el botón del navegador la página puede venir guardada con el telón cerrado */
  addEventListener('pageshow',e=>{if(e.persisted){document.querySelectorAll('.telon').forEach(t=>t.remove());ScrollTrigger.refresh()}});
  addEventListener('load',()=>ScrollTrigger.refresh());return Esc})();
}

;/* Videos de Mau (cuenta pública de TikTok, @minimalcrea). En la página corre un tramo corto y sin sonido; al tocar se abre el original con sonido. */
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
    Tienda.capa().append(d);d.addEventListener('close',()=>{d.remove();a.focus()});d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()});d.showModal();d.querySelector("button").focus()});
  /* Corren solo los que se ven. Fuera de pantalla se pausan, para no gastar batería ni datos */
  if(!quieto){const o=new IntersectionObserver(L=>L.forEach(x=>{const v=x.target;if(x.isIntersecting){v.muted=true;v.play().then(()=>v.closest('.vid,.pan')?.classList.add('corre')).catch(()=>{})}else v.pause()}),{threshold:.35}),busca=()=>document.querySelectorAll('video[data-solo]:not([data-o])').forEach(v=>{v.dataset.o='';o.observe(v)});
    Tienda.listo(()=>{busca();new MutationObserver(busca).observe(document.querySelector('main')||document.body,{childList:true,subtree:true})})}
  return de=>{const L=V.filter(v=>v.de.some(d=>de.startsWith(d))&&Tienda.v[v.id]);return L.length?`<div class="vids" data-carrusel="auto" tabindex="0" role="group" aria-label="Videos">${L.map(v=>`<a class="vid" href="${url(v.id)}" data-id="${v.id}" data-t="${v.t}"><video data-solo muted loop playsinline preload="none" poster="${Tienda.v[v.id]?.[1]||''}" src="${Tienda.v[v.id]?.[0]||''}" aria-hidden="true" tabindex="-1"></video><span class="vt"><b>${v.t}</b><small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/></svg>Ver con sonido</small></span></a>`).join('')}</div>`:''}})();

;/* Carrito de Tiendanube dentro del panel del diseño. Los productos, los importes y el total los escribe Tiendanube: acá solo se le pide el cambio y se muestra lo que responde.
   Si algo no sale como se espera, se va a la página del carrito de siempre */
self.Carro=(()=>{
const D=document.getElementById('mc-carro'),b=document.getElementById('carr');if(!D||!b)return;
const u=Tienda.u.carrito,$=q=>D.querySelector(q),avisa=t=>{const s=document.getElementById('mc-cs');s.textContent='';setTimeout(()=>s.textContent=t,60)};
const globo=()=>{const n=+$('.cb')?.dataset.n||0;let g=b.querySelector('i');if(!g){g=document.createElement('i');b.append(g)}g.textContent=n||'';g.hidden=!n;b.setAttribute('aria-label',n?`Carrito, ${n===1?'1 producto':n+' productos'}`:'Carrito, vacío');return n};
const envio=()=>D.querySelectorAll('[data-envio-aca]').forEach(e=>e.innerHTML=Envio.html());
const abre=()=>{if(!D.open){D.showModal();$('#ct').focus({preventScroll:true});document.documentElement.classList.add('mc-trabada');self.Suave?.stop()}};
const pide=async(datos,sube)=>{D.classList.add('ocupa');const antes=globo();try{const r=await fetch(u,{method:'POST',body:datos,credentials:'same-origin'});if(!r.ok)throw 0;const n=new DOMParser().parseFromString(await r.text(),'text/html').getElementById('mc-carro');if(!n)throw 0;
  for(const c of['.cb','.cp']){const a=$(c),z=n.querySelector(c);a.replaceWith(document.importNode(z,true))}envio();const k=globo();if(sube&&k<=antes)throw 0;abre();return k}catch{location.href=u;return null}finally{D.classList.remove('ocupa')}};
const suma=async(p,op={},bo)=>{const f=new FormData();f.append('add_to_cart',p.pid);f.append('quantity',1);(p.vars||[]).forEach(x=>{const o=x.opciones.find(o=>o.nombre===op[x.k]);if(o)f.append(`variation[${x.id}]`,o.id)});return manda(f,bo)};
const manda=async(f,bo)=>{if(bo){if(bo.dataset.espera)return;bo.dataset.espera='1'}const k=await pide(f,true);if(bo)delete bo.dataset.espera;if(k){b.classList.remove('late');void b.offsetWidth;b.classList.add('late');avisa(`Agregado. ${k===1?'1 producto':k+' productos'} en el carrito.`)}};
b.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();abre()});
D.addEventListener('close',()=>{document.documentElement.classList.remove('mc-trabada');self.Suave?.start()});
D.addEventListener('click',async e=>{if(e.target===D||e.target.closest('.cerrar')){D.close();return}const k=e.target.closest('[data-cant]');if(!k)return;const f=new FormData();f.append(`quantity[${k.dataset.item}]`,k.dataset.cant);const q=k.dataset.cant==='0',n=await pide(f);if(n===null)return;avisa(q?'Quitado del carrito.':'Cantidad cambiada.');($(`[data-cant][data-item="${k.dataset.item}"]:not([disabled])`)||$('#ct')).focus({preventScroll:true})});
/* Desde una tarjeta: en el inicio es un formulario que también anda sin programas; en la tienda, el botón + */
document.addEventListener('submit',e=>{const f=e.target.closest('form.mc-suma');if(!f)return;e.preventDefault();manda(new FormData(f),f.querySelector('button'))});
document.addEventListener('click',e=>{const m=e.target.closest('[data-mas]');if(m&&Tienda.P[m.dataset.mas]){const p=Tienda.P[m.dataset.mas],o=m.closest('.of'),c=o.querySelector('.colo [aria-pressed=true]')?.getAttribute('aria-label');suma(p,{...p.variantes[0].opciones,...(c?{color:c}:{})},m)}
  const k=e.target.closest('.mc-inicio .colo button');if(k){const o=k.closest('.of');o.classList.toggle('bl',k.dataset.i==='1');k.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===k));const i=o.querySelector('[data-elige]');if(i)i.value=k.dataset.op}});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
globo();envio();return{suma,abre}})();

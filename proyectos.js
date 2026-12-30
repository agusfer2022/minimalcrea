/* Proyectos, cotizador, estudio y bio. Una función por página y una ruta por #nombre. */
{
const TIENDA='tienda.html',$=i=>document.getElementById(i),main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),wa=t=>'https://wa.me/541158580495?text='+encodeURIComponent(t);
let O=[],P=[],F={};
const cero=()=>({espacio:'',quiere:[],ancho:'',largo:'',techo:'',nose:false,zona:'',nombre:'',obra:''});let r=cero();
try{r=Object.assign(r,JSON.parse(sessionStorage.getItem('cotizador')||'{}'))}catch{}
const guarda=()=>{try{sessionStorage.setItem('cotizador',JSON.stringify(r))}catch{}};
const PLIEGA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>';
/* Puerta que se corre con el dedo, el mouse o las flechas. Atrás está abierto y encima, cerrado */
const comp=(o,extra='')=>`<div class="comp"><img src="${o.fotos[1]}" alt="${esc(o.alt[1])}"><img src="${o.fotos[0]}" alt="${esc(o.alt[0])}"><em aria-hidden="true">Abierto</em><em aria-hidden="true">Cerrado</em><input type="range" class="corre" min="0" max="100" value="50" aria-label="Abrir la puerta: ${esc(o.nombre)}" aria-valuetext="A medio abrir"><i aria-hidden="true">${PLIEGA}</i>${extra}</div>`;
main.addEventListener('input',x=>{if(!x.target.matches('.corre'))return;const v=+x.target.value,c=x.target.closest('.comp');c.style.setProperty('--p',v+'%');c.classList.toggle('casi0',v<26);c.classList.toggle('casi1',v>74);x.target.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')});
['pointerdown','pointerup','pointercancel'].forEach(n=>main.addEventListener(n,x=>{if(x.target.matches('.corre'))x.target.closest('.comp').classList.toggle('agarra',n==='pointerdown')}));
const carta=o=>`<a class="tarjeta" href="#${o.id}"><div class="foto">${o.fotos.map((f,i)=>`<img src="${f}" alt="${i?'':esc(o.alt[0])}" loading="lazy">`).join('')}</div><b>${esc(o.nombre)}</b></a>`;

/* La primera obra se abre sola a medida que la persona baja */
const SELLOS=['Termotanque','Lavarropas','Estantes'];
const proyectos=()=>{document.title='Proyectos, Minimalcrea';const [a,...L]=O;main.innerHTML=`<section class="tel toldo"><div class="tel-f"><h1><span>Cerrado</span> <span>y abierto</span></h1><div class="tel-p"><img src="${a.fotos[1]}" alt="${esc(a.alt[1])}"><img src="${a.fotos[0]}" alt="${esc(a.alt[0])}">${SELLOS.map((s,i)=>`<b class="sello s${i}">${s}</b>`).join('')}</div><div class="tel-t"><p>${esc(a.nombre)}</p><a class="boton" href="#${a.id}">Ver este proyecto</a></div></div></section>
<div class="pjs">${L.map(o=>`<article class="pj">${comp(o)}<div><h2>${esc(o.nombre)}</h2><p>${esc(o.problema)}</p><a class="boton" href="#${o.id}">Ver cómo lo resolvimos</a></div></article>`).join('')}</div>
${self.Videos?`<section class="mira x"><h2>Miralos en movimiento</h2>${Videos('proyectos')}</section>`:''}<section class="tuyo x"><div><h2>El próximo es el tuyo</h2><p>Contanos cómo es tu balcón y mirá cómo se arma.</p><a class="boton" href="#cotizar">Cotizar mi balcón</a></div><div data-iso="listo"></div></section>`;isos()};
const isos=()=>main.querySelectorAll('[data-iso]').forEach(l=>{l.innerHTML=Iso[l.dataset.iso]();new IntersectionObserver(([x])=>{if(x.isIntersecting)l.classList.add('va');l.classList.toggle('quieta',!x.isIntersecting)},{threshold:.25}).observe(l)});

const pesos=v=>'$'+v.toLocaleString('es-AR');
const obra=o=>{document.title=o.nombre+', Minimalcrea';main.innerHTML=`<article><div class="obra x">${comp(o)}<div class="tt"><a class="vol" href="#proyectos">Proyectos</a><h1>${esc(o.nombre)}</h1><div class="caso"><h2>El problema</h2><p>${esc(o.problema)}</p></div><div class="caso si"><h2>Lo que hicimos</h2><p>${esc(o.solucion)}</p></div><a class="boton ya" href="#cotizar-${o.id}">Quiero algo así</a></div></div>
<section class="hecho x"><h2>Cómo está hecho</h2><ul>${o.detalles.map(d=>`<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 7"/></svg>${esc(d)}</li>`).join('')}</ul></section>
<section class="combi x"><h2>${o.usa.length>1?'Los muebles que usamos':'El mueble que usamos'}</h2><div class="gri">${o.usa.map(u=>{const p=P.find(p=>p.id===u),f=F[u].fotos[0],v=p.variantes.map(v=>v.precio);return`<a class="tarjeta" href="${TIENDA}#${u}"><div class="foto"><img src="${f.src}" alt="${esc(f.alt)}" loading="lazy"></div><div class="tx"><b>${esc(p.nombre)}</b><span class="precio">${v.length?pesos(Math.min(...v)):'A cotizar'}</span></div></a>`}).join('')}</div></section>
<section class="grupo x otros"><h2>Otros balcones</h2><div class="gri n3">${(k=>[1,2,3].map(i=>carta(O[(k+i)%O.length])).join(''))(O.indexOf(o))}</div></section></article>`};

/* ---------- Cotizador ---------- */
const ESP=['Balcón','Terraza','Patio','Otro'],QUI={privacidad:'Que no me vean',guardado:'Dónde guardar',aire:'Tapar el aire',comer:'Comer afuera',otro:'Otra cosa'};
const FQ={privacidad:'divisor-de-balcones-jardin-vertical',guardado:'mueble-de-guardado',aire:'banco-kondi',comer:'barra-minimal'};
/* El balcón se arma con una pieza por cada cosa que la persona quiere resolver */
const boceto=(nuevo='')=>{const n=r.quiere.length;return`<div class="bo" role="img" aria-label="Ilustración de tu ${esc((r.espacio==='Otro'||!r.espacio?'espacio':r.espacio).toLowerCase())}${n?' con '+n+(n===1?' mueble':' muebles'):''}">${Iso.escena({espacio:r.espacio,quiere:r.quiere,nuevo,...(r.nose?{}:{ancho:r.ancho,largo:r.largo,techo:r.techo})})}</div>`};
const mensaje=()=>{const o=O.find(x=>x.id===r.obra),m=r.nose?'no las sé todavía':[r.ancho&&r.ancho+' cm de ancho',r.largo&&r.largo+' cm de largo',r.techo&&'techo a '+r.techo+' cm'].filter(Boolean).join(', ');
  return[`Hola, soy ${r.nombre}. Quiero cotizar ${{Balcón:'mi balcón',Terraza:'mi terraza',Patio:'mi patio'}[r.espacio]||'un espacio'}.`,`Necesito: ${r.quiere.map(q=>QUI[q].toLowerCase()).join(', ')}.`,`Medidas: ${m}.`,`Zona: ${r.zona}.`,o&&`Vi este proyecto: ${o.nombre}.`,'Ahora te mando las fotos.'].filter(Boolean).join('\n')};
const num=(k,t)=>`<label class="campo"><span>${t}</span><input id="q-${k}" data-k="${k}" inputmode="numeric" maxlength="4" value="${esc(r[k])}"${r.nose?' disabled':''}></label>`;
const PASOS=[
 {t:'¿Qué espacio es?',h:()=>`<fieldset class="gra ges" aria-labelledby="ti">${ESP.map((v,i)=>`<label><input type="radio" name="espacio" id="q-e${i}" value="${v}"${r.espacio===v?' checked':''}>${Iso.escena({espacio:v})}<span>${v}</span></label>`).join('')}</fieldset>`,v:()=>r.espacio?'':'Elegí uno para seguir.'},
 {t:'¿Qué querés resolver?',a:'Podés elegir más de una.',h:()=>`<fieldset class="gra gqu" aria-labelledby="ti">${Object.entries(QUI).map(([k,v])=>`<label><input type="checkbox" name="quiere" id="q-${k}" value="${k}"${r.quiere.includes(k)?' checked':''}><span>${FQ[k]?`<img src="${F[FQ[k]].fotos[0].src}" alt="">`:'<i aria-hidden="true">?</i>'}${v}</span></label>`).join('')}</fieldset>`,v:()=>r.quiere.length?'':'Elegí al menos una.'},
 {t:'¿Cuánto mide?',a:'Más o menos está bien. En centímetros.',h:()=>`<div class="tres">${num('ancho','Ancho')}${num('largo','Largo')}${num('techo','Techo')}</div><label class="tilde"><input type="checkbox" id="q-nose"${r.nose?' checked':''}>No sé las medidas</label>`,v:()=>r.nose||r.ancho||r.largo||r.techo?'':'Poné al menos una medida o marcá que no las sabés.'},
 {t:'¿Dónde queda?',a:'Para saber si llegamos y cuánto sale el envío.',h:()=>`<label class="campo"><span>Barrio o localidad</span><input id="q-zona" data-k="zona" autocomplete="address-level2" maxlength="60" value="${esc(r.zona)}"></label>`,v:()=>r.zona.trim()?'':'Escribí tu barrio o localidad.'},
 {t:'¿Cómo te llamás?',h:()=>`<label class="campo"><span>Nombre</span><input id="q-nombre" data-k="nombre" autocomplete="given-name" maxlength="40" value="${esc(r.nombre)}"></label>`,v:()=>r.nombre.trim()?'':'Escribí tu nombre.'}];
const esc_=()=>`<div class="esc" id="esc"><p>${r.obra?`Partimos de “${esc(O.find(o=>o.id===r.obra).nombre)}”.`:'Se va armando acá. Es un boceto, no la propuesta.'}</p>${boceto()}</div>`;
const paso=n=>{const primero=PASOS.findIndex(p=>p.v());if(primero>=0&&n>primero+1){location.replace('#cotizar-'+(primero+1));return}
  if(n>PASOS.length)return resumen();const p=PASOS[n-1];document.title=p.t+' Cotizar, Minimalcrea';
  main.innerHTML=`<div class="cot-p"><form id="fo" novalidate><div class="av" aria-hidden="true">${PASOS.map((_,i)=>`<i${i<n?' class="ya"':''}></i>`).join('')}</div><p class="paso">${n} de ${PASOS.length}</p><h1 id="ti" tabindex="-1">${p.t}</h1>${p.a?`<p class="ay">${p.a}</p>`:''}${p.h()}<p class="aviso" id="avi" role="alert" hidden></p><div class="nav-c">${n>1?`<a class="boton segundo" href="#cotizar-${n-1}">Volver</a>`:''}<button class="boton" type="submit">${n===PASOS.length?'Ver mi mensaje':'Seguir'}</button></div></form>${esc_()}</div>`;
  const f=$('fo');f.addEventListener('input',x=>{const t=x.target,k=t.dataset.k;
    if(k){if(['ancho','largo','techo'].includes(k))t.value=t.value.replace(/\D/g,'');r[k]=t.value}
    else if(t.name==='espacio')r.espacio=t.value;else if(t.name==='quiere')r.quiere=[...f.querySelectorAll('[name=quiere]:checked')].map(i=>i.value);
    else if(t.id==='q-nose'){r.nose=t.checked;f.querySelectorAll('.tres input').forEach(i=>i.disabled=r.nose)}
    guarda();$('avi').hidden=true;$('esc').querySelector('.bo').outerHTML=boceto(t.name==='quiere'&&t.checked?t.value:'')});
  f.addEventListener('submit',x=>{x.preventDefault();const m=p.v();if(m){$('avi').textContent=m;$('avi').hidden=false;(f.querySelector('input:checked')||f.querySelector('input')).focus();return}location.hash='cotizar-'+(n+1)})};
const resumen=()=>{document.title='Tu mensaje, Minimalcrea';const m=mensaje(),L=m.split('\n');
  main.innerHTML=`<div class="cot-p"><div class="fin-c"><div class="av" aria-hidden="true">${PASOS.map(()=>'<i class="ya"></i>').join('')}</div><p class="paso">Listo, ${esc(r.nombre)}</p><h1 id="ti" tabindex="-1">Así le llega a Mau</h1><div class="chat"><p class="men" id="me">${esc(m)}</p></div>
<a class="boton" style="width:100%" id="env" href="${wa(m)}">Abrir WhatsApp</a><p style="margin:var(--e3) 0 var(--e2)"><b style="font-weight:600">En el chat, tocá enviar y sumá dos fotos.</b></p><button class="txt-b" id="cop" type="button">Copiar el mensaje</button>
<h2>¿Algo para corregir?</h2><ul class="rs">${[r.espacio,r.quiere.map(q=>QUI[q]).join(', '),L[2].replace('Medidas: ',''),r.zona,r.nombre].map((t,i)=>`<li><span>${esc(t)}</span><a href="#cotizar-${i+1}" aria-label="Cambiar: ${esc(PASOS[i].t)}">Cambiar</a></li>`).join('')}</ul><button class="txt-b" id="cer" type="button">Empezar de nuevo</button></div>${esc_()}</div>`;
  $('cop').onclick=async()=>{try{await navigator.clipboard.writeText(m);$('cop').textContent='Copiado'}catch{const s=getSelection();s.selectAllChildren($('me'));$('cop').textContent='Ya está seleccionado, copialo'}};
  $('cer').onclick=()=>{r=cero();guarda();location.hash='cotizar'}};

const estudio=()=>{document.title='Estudio, Minimalcrea';main.innerHTML=`<section class="est-c x toldo"><div><h1>Lo piensa un arquitecto y lo hace un taller</h1><p>Mau diseña cada mueble para el balcón donde va a vivir: con viento, sol, lluvia y poco lugar.</p><a class="boton" href="#cotizar">Cotizar mi balcón</a></div><div data-iso="taller"></div></section>
<section class="mat x"><h2>De qué está hecho</h2>${[['obra-aire-y-estantes-cerrado','Madera maciza','Pino o eucalipto con tratamiento para exterior. Se puede teñir.','Listones de pino claro'],['obra-nicho-cerrado','Hierro','Estructura de caño con pintura epoxi al horno.','Puerta con marco de hierro negro'],['obra-lavadero-abierto','A medida','Cada balcón es distinto. Por eso pedimos fotos y medidas antes de empezar.','Puerta a medida abierta']].map(([f,t,d,a])=>`<div class="ma"><img src="f/${f}.webp" alt="${a}" loading="lazy"><h3>${t}</h3><p>${d}</p></div>`).join('')}</section>
<section class="donde x"><div><h2>Villa Crespo, Buenos Aires</h2><p>Malabia 1049.</p><a class="boton" href="#proyectos">Ver proyectos</a></div><div class="abani" aria-hidden="true">${['obra-placard-abierto','obra-lavadero-cerrado','obra-nicho-abierto'].map(f=>`<img src="f/${f}.webp" alt="" loading="lazy">`).join('')}</div></section>`;isos()};

const hola=()=>{document.title='Minimalcrea';const o=O[0],fl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M8 5h11v11"/></svg>';main.innerHTML=`<div class="hola">${comp(o,'<img class="lo" src="logo.png" alt="Minimal">')}<div class="tt"><h1>Muebles para tu balcón, hechos a medida</h1><a class="boton" href="#cotizar">Cotizar mi balcón</a><a class="otro" href="${TIENDA}#ofertas">Ofertas<small>10% menos en hierro</small>${fl}</a><a class="otro" href="${TIENDA}#tienda">Tienda<small>17 productos</small>${fl}</a><a class="otro" href="#proyectos">Proyectos<small>Cerrado y abierto</small>${fl}</a><a class="otro" href="${wa('Hola, los vi en Instagram y tengo una consulta.')}">WhatsApp<small>11 5858-0495</small>${fl}</a></div></div>`};

/* ---------- Rutas ---------- */
document.querySelector('.salta').addEventListener('click',x=>{x.preventDefault();main.focus()});
const ruta=(foco,y=0)=>{const h=location.hash.slice(1),c=h.match(/^cotizar(?:-(.+))?$/),o=O.find(x=>x.id===h);document.body.classList.toggle('bio',h==='hola');
  if(c){const ob=O.find(x=>x.id===c[1]);if(ob){r.obra=ob.id;r.quiere=[...new Set([...r.quiere,...ob.resuelve])];r.espacio||='Balcón';guarda();paso(1)}else paso(Math.max(1,Math.min(6,+c[1]||1)))}
  else if(o)obra(o);else if(h==='estudio')estudio();else if(h==='hola')hola();else proyectos();
  self.Seo?.(c?'cotizar':o||h==='estudio'||h==='hola'?h:'proyectos',{titulo:!c||h==='cotizar'});
  if(foco){scrollTo(0,y);($('ti')||main).focus({preventScroll:true})}};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const arranca=d=>{if(d?.r)r=Object.assign(cero(),d.r);window.claude?.hot?.snapshot?.(()=>({r}));
  Promise.all(['obras.json','productos.json','fichas.json'].map(u=>fetch(u).then(x=>{if(!x.ok)throw 0;return x.json()}))).then(([a,b,f])=>{O=a;P=b.productos;F=f;if(r.obra&&!O.some(o=>o.id===r.obra))r.obra='';self.Mov?Mov.rutas(y=>ruta(true,y)):addEventListener('hashchange',()=>ruta(true));ruta(false);self.Mov?.fotos();self.Esc?.()}).catch(x=>{console.error(x);main.innerHTML=`<div class="vacio x"><h1 style="font-size:var(--t-titulo)">No pudimos cargar la página</h1><p>Recargala o escribinos.</p><a class="boton" href="${wa('Hola, quiero cotizar mi balcón.')}">Escribir por WhatsApp</a></div>`})};
matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('anima');
window.claude?.hot?.ready?window.claude.hot.ready(arranca):arranca();
}

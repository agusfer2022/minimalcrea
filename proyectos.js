/* Proyectos, cotizador, estudio y bio. Una función por página y una ruta por #nombre. */
{
const TIENDA='tienda.html',$=i=>document.getElementById(i),main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),wa=t=>'https://wa.me/541158580495?text='+encodeURIComponent(t);
const falta=t=>`<span class="falta">Falta: ${t}</span>`;
let O=[],P=[];
const cero=()=>({espacio:'',quiere:[],ancho:'',largo:'',techo:'',nose:false,zona:'',nombre:'',obra:''});let r=cero();
try{r=Object.assign(r,JSON.parse(sessionStorage.getItem('cotizador')||'{}'))}catch{}
const guarda=()=>{try{sessionStorage.setItem('cotizador',JSON.stringify(r))}catch{}};
const puerta=(o,extra='')=>`<div class="pu" id="pu"><img src="${o.fotos[0]}" alt="${esc(o.alt[0])}"><img src="${o.fotos[1]}" alt="${esc(o.alt[1])}">${extra}<button class="boton" id="ab" type="button" aria-pressed="false">Abrir</button></div>`;
const abre=()=>$('ab').addEventListener('click',()=>{const a=$('pu').classList.toggle('op');$('ab').textContent=a?'Cerrar':'Abrir';$('ab').setAttribute('aria-pressed',a)});
const cartas=L=>`<div class="pre-l">${L.map(o=>`<a class="tarjeta" href="#${o.id}"><div class="foto">${o.fotos.map((f,i)=>`<img src="${f}" alt="${i?'':esc(o.alt[0])}" loading="lazy">`).join('')}</div><b>${esc(o.nombre)}</b></a>`).join('')}</div>`;

const proyectos=()=>{document.title='Proyectos, Minimalcrea';main.innerHTML=`<div class="cab x"><h1>Cerrado y abierto</h1><p>Balcones reales. Entrá a cada uno y abrí la puerta.</p></div><div class="x">${cartas(O)}</div>${self.Videos?`<section class="x" style="padding-top:var(--seccion)"><h2 style="font-size:var(--t-titulo)">Miralos en video</h2>${Videos('proyectos')}</section>`:''}<div class="fin x"><h2 style="font-size:var(--t-subtitulo)">¿El tuyo es distinto?</h2><p>Todos lo son. Contanos cómo es y lo dibujamos.</p><a class="boton" href="#cotizar">Cotizar mi balcón</a></div>`};

const obra=o=>{document.title=o.nombre+', Minimalcrea';main.innerHTML=`<article><div class="obra">${puerta(o)}<div class="tt"><a class="vol" href="#proyectos">Proyectos</a><h1>${esc(o.nombre)}</h1><h2>El problema</h2><p>${esc(o.problema)}</p><h2>Lo que hicimos</h2><p>${esc(o.solucion)}</p><a class="boton ya" href="#cotizar-${o.id}">Quiero algo así</a></div></div>
<section class="dos x" style="border:0"><div><h3>Cómo está hecho</h3><ul>${o.detalles.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></div><div><h3>La obra</h3><dl><dt>Barrio</dt><dd>${falta('barrio')}</dd><dt>Medidas</dt><dd>${falta('ancho, alto y profundidad')}</dd><dt>Antes</dt><dd>${falta('foto de antes')}</dd><dt>Se parece a</dt><dd>${o.usa.map(u=>`<a href="${TIENDA}#${u}" style="color:inherit">${esc(P.find(p=>p.id===u).nombre)}</a>`).join('<br>')}</dd></dl></div></section>
<section class="fin x"><h2 style="font-size:var(--t-titulo);margin-bottom:var(--e8)">Otros balcones</h2>${cartas(O.filter(x=>x!==o).slice(0,2))}</section></article>`;abre()};

/* ---------- Cotizador ---------- */
const ESP=['Balcón','Terraza','Patio','Otro'],QUI={privacidad:'Que no me vean',guardado:'Dónde guardar',aire:'Tapar el aire',comer:'Comer afuera',otro:'Otra cosa'};
/* Boceto: suma una pieza por cada cosa que la persona quiere resolver */
const boceto=(nuevo='')=>{const pz=[],suma=(k,...a)=>{if(r.quiere.includes(k))pz.push([...a,k])};suma('privacidad',90,240,TIPOS.divisor(90,240));suma('guardado',80,190,TIPOS.guardado(80,190));suma('aire',95,70,TIPOS.baulera(95,70));suma('comer',100,108,`<g transform="translate(0 8)">${TIPOS.set(100,100)}</g>`);
  let x=70;const g=pz.map(([w,h,s,k])=>{const t=`<g transform="translate(${x} ${270-h})"><g${k===nuevo?' class="nueva"':''}>${s}</g></g>`;x+=w+16;return t}).join(''),W=Math.max(420,x+10),a=!r.nose&&+r.ancho;
  return`<svg viewBox="0 0 ${W} 270" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Boceto con una persona de 1,70 m${pz.length?' y '+pz.length+(pz.length===1?' mueble':' muebles'):''}"><g transform="translate(8 100)">${PERSONA}</g>${g}${a?`<path class="cota" d="M8 18h${W-16}M8 11v14M${W-8} 11v14"/><rect x="${W/2-58}" y="2" width="116" height="32" fill="#ecebe7"/><text x="${W/2}" y="26" text-anchor="middle">${a} cm</text>`:''}</svg>`};
const mensaje=()=>{const o=O.find(x=>x.id===r.obra),m=r.nose?'no las sé todavía':[r.ancho&&r.ancho+' cm de ancho',r.largo&&r.largo+' cm de largo',r.techo&&'techo a '+r.techo+' cm'].filter(Boolean).join(', ');
  return[`Hola, soy ${r.nombre}. Quiero cotizar ${{Balcón:'mi balcón',Terraza:'mi terraza',Patio:'mi patio'}[r.espacio]||'un espacio'}.`,`Necesito: ${r.quiere.map(q=>QUI[q].toLowerCase()).join(', ')}.`,`Medidas: ${m}.`,`Zona: ${r.zona}.`,o&&`Vi este proyecto: ${o.nombre}.`,'Ahora te mando las fotos.'].filter(Boolean).join('\n')};
const num=(k,t)=>`<label class="campo"><span>${t}</span><input id="q-${k}" data-k="${k}" inputmode="numeric" maxlength="4" value="${esc(r[k])}"${r.nose?' disabled':''}></label>`;
const PASOS=[
 {t:'¿Qué espacio es?',h:()=>`<fieldset class="gra" aria-labelledby="ti">${ESP.map((v,i)=>`<label><input type="radio" name="espacio" id="q-e${i}" value="${v}"${r.espacio===v?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`,v:()=>r.espacio?'':'Elegí uno para seguir.'},
 {t:'¿Qué querés resolver?',a:'Podés elegir más de una.',h:()=>`<fieldset class="gra" aria-labelledby="ti">${Object.entries(QUI).map(([k,v])=>`<label><input type="checkbox" name="quiere" id="q-${k}" value="${k}"${r.quiere.includes(k)?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`,v:()=>r.quiere.length?'':'Elegí al menos una.'},
 {t:'¿Cuánto mide?',a:'Más o menos está bien. En centímetros.',h:()=>`<div class="tres">${num('ancho','Ancho')}${num('largo','Largo')}${num('techo','Techo')}</div><label class="tilde"><input type="checkbox" id="q-nose"${r.nose?' checked':''}>No sé las medidas</label>`,v:()=>r.nose||r.ancho||r.largo||r.techo?'':'Poné al menos una medida o marcá que no las sabés.'},
 {t:'¿Dónde queda?',a:'Para saber si llegamos y cuánto sale el envío.',h:()=>`<label class="campo"><span>Barrio o localidad</span><input id="q-zona" data-k="zona" autocomplete="address-level2" maxlength="60" value="${esc(r.zona)}"></label>`,v:()=>r.zona.trim()?'':'Escribí tu barrio o localidad.'},
 {t:'¿Cómo te llamás?',h:()=>`<label class="campo"><span>Nombre</span><input id="q-nombre" data-k="nombre" autocomplete="given-name" maxlength="40" value="${esc(r.nombre)}"></label>`,v:()=>r.nombre.trim()?'':'Escribí tu nombre.'}];
const esc_=()=>`<div class="esc" id="esc"><p>${r.obra?`Partimos de “${esc(O.find(o=>o.id===r.obra).nombre)}”.`:'Tu balcón se va armando acá. Es un boceto, no la propuesta.'}</p>${boceto()}</div>`;
const paso=n=>{const primero=PASOS.findIndex(p=>p.v());if(primero>=0&&n>primero+1){location.replace('#cotizar-'+(primero+1));return}
  if(n>PASOS.length)return resumen();const p=PASOS[n-1];document.title=p.t+' Cotizar, Minimalcrea';
  main.innerHTML=`<div class="cot-p"><form id="fo" novalidate><div class="av" style="--w:${n/PASOS.length*100}%"><i></i></div><p class="paso">${n} de ${PASOS.length}</p><h1 id="ti" tabindex="-1">${p.t}</h1>${p.a?`<p class="ay">${p.a}</p>`:''}${p.h()}<p class="aviso" id="avi" role="alert" hidden></p><div class="nav-c">${n>1?`<a class="boton segundo" href="#cotizar-${n-1}">Volver</a>`:''}<button class="boton" type="submit">${n===PASOS.length?'Ver mi mensaje':'Seguir'}</button></div></form>${esc_()}</div>`;
  const f=$('fo');f.addEventListener('input',x=>{const t=x.target,k=t.dataset.k;
    if(k){if(['ancho','largo','techo'].includes(k))t.value=t.value.replace(/\D/g,'');r[k]=t.value}
    else if(t.name==='espacio')r.espacio=t.value;else if(t.name==='quiere')r.quiere=[...f.querySelectorAll('[name=quiere]:checked')].map(i=>i.value);
    else if(t.id==='q-nose'){r.nose=t.checked;f.querySelectorAll('.tres input').forEach(i=>i.disabled=r.nose)}
    guarda();$('avi').hidden=true;$('esc').querySelector('svg').outerHTML=boceto(t.name==='quiere'&&t.checked?t.value:'')});
  f.addEventListener('submit',x=>{x.preventDefault();const m=p.v();if(m){$('avi').textContent=m;$('avi').hidden=false;(f.querySelector('input:checked')||f.querySelector('input')).focus();return}location.hash='cotizar-'+(n+1)})};
const resumen=()=>{document.title='Tu mensaje, Minimalcrea';const m=mensaje(),L=m.split('\n');
  main.innerHTML=`<div class="cot-p"><div class="fin-c"><div class="av" style="--w:100%"><i></i></div><p class="paso">Listo, ${esc(r.nombre)}</p><h1 id="ti" tabindex="-1">Así le llega a Mau</h1><p class="men" id="me">${esc(m)}</p>
<a class="boton" style="width:100%" id="env" href="${wa(m)}">Abrir WhatsApp</a><p style="margin:var(--e3) 0 var(--e2)"><b style="font-weight:600">En el chat, tocá enviar y sumá dos fotos.</b> ${falta('en cuánto tiempo responde Mau')}</p><button class="txt-b" id="cop" type="button">Copiar el mensaje</button>
<h2 style="font-size:var(--t-producto);font-weight:600;letter-spacing:-.02em;margin-top:var(--e6)">¿Algo para corregir?</h2><ul class="rs">${[r.espacio,r.quiere.map(q=>QUI[q]).join(', '),L[2].replace('Medidas: ',''),r.zona,r.nombre].map((t,i)=>`<li><span>${esc(t)}</span><a href="#cotizar-${i+1}" aria-label="Cambiar: ${esc(PASOS[i].t)}">Cambiar</a></li>`).join('')}</ul><button class="txt-b" id="cer" type="button">Empezar de nuevo</button></div>${esc_()}</div>`;
  $('cop').onclick=async()=>{try{await navigator.clipboard.writeText(m);$('cop').textContent='Copiado'}catch{const s=getSelection();s.selectAllChildren($('me'));$('cop').textContent='Ya está seleccionado, copialo'}};
  $('cer').onclick=()=>{r=cero();guarda();location.hash='cotizar'}};

const estudio=()=>{document.title='Estudio, Minimalcrea';main.innerHTML=`<div class="est-c x"><div><h1>Lo piensa un arquitecto y lo hace un taller</h1><p>Mau diseña cada mueble para el balcón donde va a vivir: con viento, sol, lluvia y poco lugar.</p><p>${falta('dos líneas de su historia')}</p><a class="boton" href="#cotizar">Cotizar mi balcón</a></div><div class="hueco">${falta('foto de Mau en el taller')}</div></div>
<div class="mat">${[['obra-aire-y-estantes-cerrado','Madera maciza','Pino o eucalipto con tratamiento para exterior. Se puede teñir.','Listones de pino claro'],['obra-nicho-cerrado','Hierro','Estructura de caño con pintura epoxi al horno.','Puerta con marco de hierro negro'],['obra-lavadero-abierto','A medida','Cada balcón es distinto. Por eso pedimos fotos y medidas antes de empezar.','Puerta a medida abierta']].map(([f,t,d,a])=>`<div><img src="f/${f}.webp" alt="${a}" loading="lazy"><h2>${t}</h2><p>${d}</p></div>`).join('')}</div>
<section class="fin x"><h2 style="font-size:var(--t-titulo)">Villa Crespo, Buenos Aires</h2><p style="font-size:var(--t-bajada)">Malabia 1049. ${falta('si se puede visitar y en qué horario')}</p><a class="boton segundo" href="#proyectos">Ver proyectos</a></section>`};

const hola=()=>{document.title='Minimalcrea';const o=O[0];main.innerHTML=`<div class="hola">${puerta(o,'<img class="lo" src="logo.png" alt="Minimal">')}<div class="tt"><h1>Cada centímetro del balcón, resuelto</h1><a class="boton" href="#cotizar">Cotizar mi balcón</a><a class="otro" href="#${o.id}">Este proyecto<small>${esc(o.nombre)}</small></a><a class="otro" href="${TIENDA}#tienda">Tienda<small>17 productos</small></a><a class="otro" href="${wa('Hola, los vi en Instagram y tengo una consulta.')}">WhatsApp<small>11 5858-0495</small></a></div></div>`;abre()};

/* ---------- Rutas ---------- */
document.querySelector('.salta').addEventListener('click',x=>{x.preventDefault();main.focus()});
const ruta=(foco,y=0)=>{const h=location.hash.slice(1),c=h.match(/^cotizar(?:-(.+))?$/),o=O.find(x=>x.id===h);document.body.classList.toggle('bio',h==='hola');
  if(c){const ob=O.find(x=>x.id===c[1]);if(ob){r.obra=ob.id;r.quiere=[...new Set([...r.quiere,...ob.resuelve])];r.espacio||='Balcón';guarda();paso(1)}else paso(Math.max(1,Math.min(6,+c[1]||1)))}
  else if(o)obra(o);else if(h==='estudio')estudio();else if(h==='hola')hola();else proyectos();
  self.Seo?.(c?'cotizar':o||h==='estudio'||h==='hola'?h:'proyectos',{titulo:!c||h==='cotizar'});
  if(foco){scrollTo(0,y);($('ti')||main).focus({preventScroll:true})}};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const arranca=d=>{if(d?.r)r=Object.assign(cero(),d.r);window.claude?.hot?.snapshot?.(()=>({r}));
  Promise.all(['obras.json','productos.json'].map(u=>fetch(u).then(x=>{if(!x.ok)throw 0;return x.json()}))).then(([a,b])=>{O=a;P=b.productos;if(r.obra&&!O.some(o=>o.id===r.obra))r.obra='';self.Mov?Mov.rutas(y=>ruta(true,y)):addEventListener('hashchange',()=>ruta(true));ruta(false);self.Mov?.fotos();self.Esc?.()}).catch(x=>{console.error(x);main.innerHTML=`<div class="vacio x"><h1 style="font-size:var(--t-titulo)">No pudimos cargar la página</h1><p>Recargala o escribinos.</p><a class="boton" href="${wa('Hola, quiero cotizar mi balcón.')}">Escribir por WhatsApp</a></div>`})};
window.claude?.hot?.ready?window.claude.hot.ready(arranca):arranca();
}

/* Tienda y fichas. Dos plantillas: lista() y ficha(). Los datos salen de productos.json y fichas.json. */
{
const $=i=>document.getElementById(i),main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pesos=v=>'$'+Math.round(v).toLocaleString('es-AR'),wa=t=>'https://wa.me/541158580495?text='+encodeURIComponent(t);
/* Los grupos son los mismos del menú. Las cuatro necesidades siguen andando como enlace, sin botón propio */
const TIPO={'barras-y-banquetas':['Barras y banquetas','Para comer afuera, colgadas de la baranda o apoyadas.',['barra-minimal','banqueta-minimal','set-barra-y-banquetas']],'mesas-y-sillas':['Mesas y sillas','Hierro y chapa plegada, para adentro o para el balcón.',['mesa-de-arrime','mesa-nido','mesa-ratona','mesa-plegable','silla-nn','estanteria-macetero']],divisores:['Divisores y cerramientos','Privacidad para que el balcón vuelva a ser tuyo.',['divisor-de-balcones-jardin-vertical','cerramientos-de-balcon']],'muebles-de-guardado':['Muebles de guardado','Lugar para lo que hoy está a la vista.',['mueble-de-guardado','banco-baulera','banco-kondi','mueble-escobero']],'a-medida':['A medida','Si no existe, lo diseñamos.',['puertas-a-medida','muebles-a-medida']]};
const SOL={ofertas:['Ofertas','Lo más nuevo en hierro, con 10% menos.'],...TIPO,privacidad:['Que no me vean','Divisores y cerramientos para que el balcón vuelva a ser tuyo.'],guardado:['Dónde guardar','Lugar para lo que hoy está a la vista.'],'tapar-el-aire':['Tapar el aire','El equipo deja de verse y sigue ventilando.'],'comer-afuera':['Comer afuera','Barras, banquetas y mesas que se corren o se pliegan.']};
const PRECIO=[['','Todos'],['0-200000','Hasta $200.000'],['200000-700000','$200.000 a $700.000'],['700000-9e9','Más de $700.000'],['c','A cotizar']];
const BOTON={comprar:'Agregar al carrito','a-tu-medida':'Agregar al carrito',proyecto:'Cotizar por WhatsApp'};
let P=[],F={},e={precio:'',ancho:0,op:{},div:{ancho:'',techo:'',zona:''},cer:{largo:'',alto:''}},ojo;

const minimo=p=>Math.min(...p.variantes.map(v=>v.precio));
const precio=p=>!p.variantes.length?'A cotizar':(new Set(p.variantes.map(v=>v.precio)).size>1?'desde ':'')+pesos(minimo(p));
const medida=p=>{const m=p.medidasCm,l=[...new Set(p.variantes.map(v=>v.opciones.largo).filter(Boolean))];
  if(p.id.startsWith('divisor'))return'De 30 a 180 cm de ancho';if(p.camino==='proyecto')return'A tu medida';
  if(l.length)return(p.id.startsWith('set')?'Barra de ':'')+l.join(' o ');
  if(m?.ancho)return`${m.ancho} × ${m.profundidad} × ${m.alto} cm`;if(m?.grande)return m.grande+' cm la grande';if(m?.alto)return m.alto+' cm de alto';return''};
const baja=p=>p.antes?Math.round((1-minimo(p)/p.antes)*100):0,antes=p=>p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:'';
const mouse=matchMedia('(hover:hover)').matches;
const tarjeta=p=>{const f=F[p.id],w=f.anchoMin,m=medida(p),dos=mouse&&f.fotos[1];
  return`<a class="tarjeta" href="#${p.id}"><div class="foto">${p.antes?`<span class="promo">${baja(p)}% menos</span>`:''}<img src="${f.fotos[0].src}" alt="${esc(f.fotos[0].alt)}" loading="lazy">${dos?`<img class="otra" src="${dos.src}" alt="" loading="lazy">`:''}</div><div class="tx"><b>${esc(p.nombre)}</b>${m?`<span class="medida">${esc(m)}</span>`:''}<span class="precio">${precio(p)}${antes(p)}</span>${p.variantes.length?`<span class="cuotas">3 cuotas sin interés de ${pesos(minimo(p)/3)}</span>`:''}${f.entrega?`<span class="cuotas">Entrega en ${f.entrega}</span>`:''}${e.ancho&&w?`<span class="entra"><i style="--w:${Math.min(100,w/e.ancho*100)}%"></i>${p.id.startsWith('divisor')?'Se hace del ancho justo':w===e.ancho?'Entra justo':`Te sobran ${e.ancho-w} cm`}</span>`:''}</div></a>`};
/* Oferta: la misma tarjeta, con los dos colores para tocar */
const oferta=p=>{const f=F[p.id].fotos,n=f.find(x=>x.si?.color==='Negro'),b=f.find(x=>x.si?.color==='Blanco');
  return`<div class="of"><a class="tarjeta" href="#${p.id}"><div class="foto"><span class="promo">${baja(p)}% menos</span><img src="${n.src}" alt="${esc(n.alt)}" loading="lazy">${b?`<img src="${b.src}" alt="" loading="lazy">`:''}</div><div class="tx"><b>${esc(p.nombre)}</b><span class="precio">${precio(p)}${antes(p)}</span><span class="cuotas">3 cuotas sin interés de ${pesos(minimo(p)/3)}</span></div></a><button class="mas" type="button" data-mas="${p.id}" aria-label="Agregar ${esc(p.nombre)} al carrito"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>${b?`<div class="colo" role="group" aria-label="Color de ${esc(p.nombre)}">${['Negro','Blanco'].map((c,i)=>`<button type="button" aria-pressed="${!i}" aria-label="${c}"><i style="--c:${i?'#fff':'#17181a'}"></i></button>`).join('')}</div>`:''}</div>`};
main.addEventListener('click',x=>{const b=x.target.closest('.colo button');if(!b)return;const p=b.closest('.of'),blanco=b.getAttribute('aria-label')==='Blanco',id=p.querySelector('a').hash.slice(1);p.classList.toggle('bl',blanco);p.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===b));e.op[id]={...e.op[id],color:blanco?'Blanco':'Negro'}});

/* ---------- Lista ---------- */
/* Sin filtros, la tienda se recorre por grupos. Con filtros, es una sola lista */
const tipo=p=>Object.keys(TIPO).find(k=>TIPO[k][2].includes(p.id));
/* Cómo se ven los productos. En el teléfono: deslizar, de a dos o de a uno. En la computadora: chicos o grandes */
let vista='';try{vista=localStorage.getItem('vista')||''}catch{}
const VISTA=[['des','Deslizar','<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3 7v10M21 7v10"/>'],['ch','Fotos chicas','<rect x="4" y="4" width="6.500" height="16" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="16" rx="1.500"/>'],['gr','Fotos grandes','<rect x="4" y="4" width="16" height="16" rx="2"/>']];
const GRUPOS=Object.entries(TIPO).filter(([k])=>k!=='mesas-y-sillas');
const CARA={'barras-y-banquetas':'barra-minimal','mesas-y-sillas':'mesa-ratona',divisores:'divisor-de-balcones-jardin-vertical','muebles-de-guardado':'mueble-de-guardado','a-medida':'puertas-a-medida',};
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
function lista(sol){
  const [t,b]=SOL[sol]||['Productos','Muebles de hierro y madera, hechos en Villa Crespo.'];document.title=t+', Minimalcrea';
  main.innerHTML=`<div class="cab x"><h1>${t}</h1><p>${b}</p></div>
<div class="barra x"><nav class="solu" aria-label="Tipo de producto">${[['tienda','Todo'],['ofertas','Ofertas'],...Object.entries(TIPO).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<a class="chip" href="#${k}"${(SOL[sol]?sol:'tienda')===k?' aria-current="page"':''}>${CARA[k]?`<img src="${F[CARA[k]].fotos[0].src}" alt="" width="40" height="40">`:''}${n}</a>`).join('')}</nav><button class="filtra" id="fa" type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/></svg><span>Filtrar</span><b id="fn" hidden></b></button></div>
<div class="acti x" id="ac"></div><div class="vista x"><p id="cu" role="status"></p><div role="group" aria-label="Cómo ver los productos" id="vi">${VISTA.map(([k,n,d])=>`<button type="button" data-v="${k}" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></button>`).join('')}</div></div><div id="gr"></div>
<section class="fin x"><h2>¿No encontrás lo que buscás?</h2><p>Mandanos una foto del lugar y lo diseñamos.</p><a class="boton" href="#muebles-a-medida">Ver muebles a medida</a></section>
<dialog class="filtro" id="fd" aria-labelledby="ft"><div class="ft"><h2 id="ft">Filtrar</h2><button class="cerrar" type="button" aria-label="Cerrar">${X}</button></div>
<div class="ran"><label for="an"><span>Ancho que tenés</span><output id="ao"></output></label><input type="range" id="an" min="20" max="200" step="10" value="${e.ancho||20}"></div>
<fieldset class="opciones"><legend>Precio</legend>${PRECIO.map(([v,n],i)=>`<label><input type="radio" name="precio" id="p${i}" value="${v}"${v===e.precio?' checked':''}><span>${n}</span></label>`).join('')}</fieldset>
<div class="fp"><button class="txt-b" id="li" type="button">Borrar</button><button class="boton" id="ve" type="button"></button></div></dialog>`;
  const mira=()=>{const todo=!SOL[sol]&&!e.precio&&!e.ancho,v=todo?vista||'des':vista==='gr'?'gr':'ch',gr=$('gr');gr.dataset.v=v;$('vi').classList.toggle('todo',todo);
    $('vi').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v||v==='des'&&b.dataset.v==='ch'&&innerWidth>860));gr.querySelectorAll('.gri').forEach(g=>{g.scrollLeft=0})};
  $('vi').onclick=x=>{const b=x.target.closest('button');if(!b)return;vista=b.dataset.v;try{localStorage.setItem('vista',vista)}catch{}const f=()=>{mira();self.ScrollTrigger?.refresh()};document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(f):f()};
  const D=$('fd'),pinta=()=>{pone();mira()},pone=()=>{
    const n=(e.precio?1:0)+(e.ancho?1:0);$('ao').textContent=e.ancho?e.ancho+' cm':'Cualquiera';$('li').hidden=!n;$('fn').hidden=!n;$('fn').textContent=n;$('an').setAttribute('aria-valuetext',e.ancho?e.ancho+' centímetros':'Cualquiera');
    $('ac').innerHTML=(e.ancho?`<button type="button" data-q="ancho"><span class="oculto">Quitar: </span>Entra en ${e.ancho} cm ${X}</button>`:'')+(e.precio?`<button type="button" data-q="precio"><span class="oculto">Quitar: </span>${PRECIO.find(x=>x[0]===e.precio)[1]} ${X}</button>`:'');
    const [a,z]=e.precio.split('-').map(Number),base=P.filter(p=>(!SOL[sol]||(sol==='ofertas'?p.antes:TIPO[sol]?TIPO[sol][2].includes(p.id):p.soluciones.includes(sol)))&&(!e.precio||(e.precio==='c'?!p.variantes.length:p.variantes.some(v=>v.precio>a&&v.precio<=z||a===0&&v.precio<=z))));
    const libre=p=>p.camino==='proyecto',si=base.filter(p=>!e.ancho||libre(p)||F[p.id].anchoMin&&F[p.id].anchoMin<=e.ancho),duda=e.ancho?base.filter(p=>!libre(p)&&!F[p.id].anchoMin):[];
    $('cu').textContent=(si.length===1?'1 producto':si.length+' productos')+(e.ancho?(si.length===1?' entra':' entran')+` en ${e.ancho} cm`:'');$('ve').textContent=si.length?`Ver ${si.length===1?'1 producto':si.length+' productos'}`:'Sin resultados';
    if(!n&&!SOL[sol]){$('gr').innerHTML=`<section class="gof"><div class="tit x"><h2>Mesas y sillas, con 10% menos</h2><a class="boton segundo" href="#ofertas">Ver las ${P.filter(p=>p.antes).length} ofertas</a></div><div class="riel" data-carrusel tabindex="0" role="group" aria-label="Productos en oferta">${P.filter(p=>p.antes).map(oferta).join('')}</div></section>${GRUPOS.map(([,[g,,c]])=>{const L=P.filter(p=>c.includes(p.id));return`<section class="grupo x"><h2>${g}</h2><div class="gri n${L.length}" data-carrusel>${L.map(tarjeta).join('')}</div></section>`}).join('')}`;return}
    $('gr').innerHTML=`<div class="x plana">${si.length?`<div class="gri">${sol==='ofertas'?si.map(oferta).join(''):si.map(tarjeta).join('')}</div>`:`<div class="vacio"><p>No hay nada con esos filtros. Probá con otro precio o más ancho, o pedilo a medida.</p><a class="boton" href="${wa(`Hola, busco algo para mi balcón${SOL[sol]?` (${SOL[sol][0].toLowerCase()})`:''}${e.ancho?` y tengo ${e.ancho} cm de ancho`:''}.`)}">Consultar por WhatsApp</a></div>`}${duda.length?`<h2>Preguntanos si entran</h2><div class="gri">${duda.map(tarjeta).join('')}</div>`:''}</div>`};
  const suelta=k=>{if(k!=='precio'){e.ancho=0;$('an').value=20;$('an').style.setProperty('--v','0%')}if(k!=='ancho'){e.precio='';$('p0').checked=true}pinta()};
  $('fa').onclick=()=>{D.showModal();document.documentElement.classList.add('trabada');self.Suave?.stop()};
  D.addEventListener('close',()=>{document.documentElement.classList.remove('trabada');self.Suave?.start();const y=$('gr').getBoundingClientRect().top+scrollY-170;if(D.returnValue==='ver'&&scrollY>y)scrollTo({top:y,behavior:'instant'});D.returnValue='';self.ScrollTrigger?.refresh()});
  D.addEventListener('click',x=>{if(x.target===D||x.target.closest('.cerrar'))D.close()});$('ve').onclick=()=>D.close('ver');
  main.querySelectorAll('[name=precio]').forEach(i=>i.addEventListener('change',()=>{e.precio=i.value;pinta()}));
  $('an').style.setProperty('--v',(($('an').value-20)/180*100)+'%');$('an').addEventListener('input',x=>{e.ancho=+x.target.value>20?+x.target.value:0;pinta()});
  $('li').addEventListener('click',()=>{suelta();$('an').focus()});$('ac').onclick=x=>{const q=x.target.closest('[data-q]');if(q){suelta(q.dataset.q);$('fa').focus()}};
  pinta();
  const act=main.querySelector('.chip[aria-current]');if(act)act.parentNode.scrollLeft=act.offsetLeft-20;
}

/* ---------- Ficha ---------- */
function ficha(p){
  const f=F[p.id],G=[...new Set(p.variantes.flatMap(v=>Object.keys(v.opciones)))],esDiv=p.id.startsWith('divisor'),esCer=p.id.startsWith('cerramientos'),W=n=>n[0].toUpperCase()+n.slice(1);
  try{const x=JSON.parse(sessionStorage.getItem('elige'));if(x&&x.id===p.id){if(p.variantes.some(v=>Object.keys(v.opciones).every(k=>v.opciones[k]===x.op[k])))e.op[p.id]={...x.op};sessionStorage.removeItem('elige')}}catch{}const sel=e.op[p.id]??={...(p.variantes.find(v=>v.opciones.color==='Negro')||p.variantes[0])?.opciones};document.title=p.nombre+', Minimalcrea';
  const vals=g=>[...new Set(p.variantes.map(v=>v.opciones[g]))],busca=o=>p.variantes.find(v=>G.every(g=>v.opciones[g]===o[g]));
  const m=p.medidasCm,obras=f.obras;
  main.innerHTML=`<article><div class="fic"><div class="gal" id="gal"><div class="tir" id="tir" tabindex="0" role="group" aria-label="Fotos, usá las flechas"></div><button class="lupita" id="amp" type="button" aria-label="Ver las fotos en grande"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button><div class="min" id="min"></div></div>
<div class="dat"><a class="vol" href="#${tipo(p)}">${TIPO[tipo(p)][0]}</a><h1>${esc(p.nombre)}</h1><p class="lin">${esc(p.linea)}</p><p class="pre" id="pr"></p><p class="not" id="cq"></p><div id="ops"></div>
${esDiv?`<label class="campo" id="cda"><span>Ancho de tu balcón, en cm</span><input id="da" inputmode="numeric" maxlength="3" placeholder="Entre 30 y 180" value="${esc(e.div.ancho)}"><small>De pared a baranda, o entre paredes.</small></label>${[['techo','¿A qué altura está el techo?',['1,80 a 3 m','Más de 3 m','No tengo techo']],['zona','¿Dónde vivís?',['CABA','Fuera de CABA']]].map(([k,t,o])=>`<fieldset class="opciones"><legend><b>${t}</b></legend>${o.map((v,i)=>`<label><input type="radio" name="${k}" id="${k}${i}" value="${v}"${e.div[k]===v?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`).join('')}`:''}
${esCer?`<div class="par"><label class="campo"><span>Largo total, en cm</span><input id="cl" inputmode="numeric" maxlength="4" value="${esc(e.cer.largo)}"></label><label class="campo"><span>Alto total, en cm</span><input id="ca" inputmode="numeric" maxlength="3" value="${esc(e.cer.alto)}"></label></div><p class="motivo">Si no las sabés, dejalas vacías.</p>`:''}
<p class="res" id="res" role="status" hidden></p><div id="irw"><a class="boton ir" id="ir" href="#"></a></div>${p.camino==='proyecto'?'':Envio.html({instala:f.instala,nombre:p.nombre})}<ul class="lis">${f.instala?`<li>${f.instala}</li>`:''}${f.entrega?`<li>Entrega en ${f.entrega}</li>`:''}${p.camino==='proyecto'?'<li>Las fotos se mandan en el chat de WhatsApp.</li>':''}</ul>${p.camino==='proyecto'?'':Pagos('3 cuotas sin interés con tarjeta. También débito, transferencia, Pago Fácil o Rapipago.')}</div></div>
<section class="med x"><div class="t"><h2>${p.camino==='proyecto'?'A tu medida':'¿Me entra?'}</h2><p class="baj">${esc(f.para)}</p><div id="mt"></div></div><div class="z" id="z"></div><dl id="dl"></dl></section>
${f.cuidado.length?`<section class="hecho x"><h2>${/exterior/.test(f.cuidado.join())?'Hecho para estar afuera':'De qué está hecho'}</h2><ul>${f.cuidado.map(c=>`<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 7"/></svg>${esc(c)}</li>`).join('')}</ul></section>`:''}
${p.camino==='comprar'?'':`<section class="sigue"><h2 class="x">${p.camino==='proyecto'?'Cómo seguimos':'Qué pasa cuando comprás'}</h2><ol class="riel" data-carrusel tabindex="0" aria-label="Pasos">${(p.camino==='proyecto'?[['foto','Nos mandás fotos','Dos fotos y las medidas de tu balcón, por WhatsApp.'],['plano','Te proponemos','Mueble, madera, color y precio. Recién ahí decidís.'],['taller','Lo fabricamos','Hierro pintado al horno y madera tratada para exterior.'],['listo','Lo instalamos','Lo coordinamos con vos.']]:[['foto','Te escribimos','Te pedimos dos fotos y las medidas por WhatsApp. Si falta algún dato, te avisamos.'],['taller','Lo fabricamos','Hierro pintado al horno y madera tratada para exterior.'],['listo','Lo instalamos',f.instala?'Sin cargo en CABA. Para el resto, lo coordinamos con vos.':'Lo coordinamos con vos.']]).map(([k,a,b],i)=>`<li data-iso="${k}"><div></div><b>${i+1}. ${a}</b><p>${b}</p></li>`).join('')}</ol></section>`}
${self.Videos?.(p.id)?`<section class="x mira"><h2>Miralo en video</h2>${Videos(p.id)}</section>`:''}
${obras.length?`<section class="obr"><h2 class="x">En balcones reales</h2><div class="riel" data-carrusel tabindex="0" role="group" aria-label="Fotos de obras">${obras.map(o=>`<img src="${o.src}" alt="${esc(o.alt)}" loading="lazy">`).join('')}</div></section>`:''}
${f.preguntas.length?`<section class="com x"><h2>Antes de comprar</h2><div class="preg">${f.preguntas.map(([q,a],i)=>`<details${i?'':' open class="abierta"'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`:''}
<section class="combi x"><h2>Va bien con</h2><div class="gri des" data-carrusel>${f.combina.map(c=>tarjeta(P.find(x=>x.id===c))).join('')}</div></section></article>`;

  /* Galería: las fotos siguen a la variante elegida */
  let clave='';const fotos=()=>{const L=f.fotos.filter(x=>Object.entries(x.si||{}).every(([k,v])=>sel[k]===v)),k=L.map(x=>x.src).join();if(k===clave)return;clave=k;const t=$('tir');
    t.innerHTML=L.map((x,i)=>`<img src="${x.src}" alt="${esc(x.alt)}"${i?' loading="lazy"':''}>`).join('');t.scrollLeft=0;const fm=$('fm');fm.src=L[0].src;fm.hidden=false;$('min').innerHTML=L.length>1?L.map((x,i)=>`<button type="button" aria-label="Foto ${i+1}"><img src="${x.src}" alt=""></button>`).join(''):'';
    const marca=()=>{const i=Math.round(t.scrollLeft/t.clientWidth);$('gal').dataset.n=L.length>1?`${i+1} de ${L.length}`:'';[...$('min').children].forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
    const va=i=>t.scrollTo({left:i*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    t.onscroll=marca;[...$('min').children].forEach((b,i)=>b.onclick=()=>va(i));t.onkeydown=x=>{const d={ArrowRight:1,ArrowLeft:-1}[x.key];if(x.key==='Enter'){x.preventDefault();grande()}else if(d){x.preventDefault();va(Math.max(0,Math.min(L.length-1,Math.round(t.scrollLeft/t.clientWidth)+d)))}};marca()};
  /* Fotos en una ventana: la página queda a la vista detrás y al costado están los datos para decidir */
  const grande=()=>{const d=document.createElement('dialog'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>d.querySelector(s);let i=Math.round($('tir').scrollLeft/$('tir').clientWidth),compra=false,va=()=>{};
    const flecha=(n,m)=>`<button class="lz-f ${n}" type="button" aria-label="${m}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n==='an'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg></button>`;
    d.className='lienzo';d.setAttribute('aria-labelledby','lzt');d.dataset.lenisPrevent='';
    /* Se vuelve a armar al cambiar una opción: fotos, precio y botón salen siempre de la ficha */
    const arma=()=>{const im=[...$('tir').children],K=im.length;
      const elige=[...$('ops').querySelectorAll('fieldset')].map(s=>`<fieldset class="opciones"><legend><b>${s.querySelector('legend').textContent}</b></legend>${[...s.querySelectorAll('input')].map(x=>{const c=x.parentNode.querySelector('.col'),m=x.parentNode.querySelector('small');return`<label><input type="radio" name="lz-${x.name}" value="${esc(x.value)}"${x.checked?' checked':''}${x.disabled?' disabled':''}><span>${c?c.outerHTML:''}${esc(x.value)}${m&&!m.hidden?`<small>${m.textContent}</small>`:''}</span></label>`}).join('')}</fieldset>`).join(''),me=medida(p)&&!G.includes('largo')&&p.camino!=='proyecto'?medida(p):'';
      d.innerHTML=`<div class="lz"><div class="lz-i"><div class="lz-r" tabindex="0" role="group" aria-label="Fotos${K>1?', usá las flechas':''}">${im.map(x=>`<div><img src="${x.getAttribute('src')}" alt="${esc(x.alt)}" draggable="false"></div>`).join('')}</div>${K>1?flecha('an','Foto anterior')+flecha('si','Foto siguiente')+'<span class="lz-n" role="status"></span>':''}<button class="lz-z" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M7.500 10.500h6M10.500 7.500v6"/></svg><span>Acercar</span></button></div>
<div class="lz-d"><h2 id="lzt" tabindex="-1">${esc(p.nombre)}</h2><p class="lin">${esc(p.linea)}</p><p class="pre">${$('pr').innerHTML}</p>${$('cq').textContent?`<p class="not">${$('cq').innerHTML}</p>`:''}<p class="lz-p">${esc(f.para)}</p>${elige}${me?`<dl><div><dt>Medidas</dt><dd>${esc(me)}</dd></div></dl>`:''}<div class="lz-c"><button class="boton" type="button">${esc($('ir').textContent.trim())}</button></div></div></div><button class="cerrar" type="button" aria-label="Cerrar">${X}</button>`;
      const r=q('.lz-r'),z=q('.lz-z'),foto=()=>r.children[i].firstChild,
        lejos=()=>{r.classList.remove('cerca');foto().style.transformOrigin='';z.setAttribute('aria-pressed','false');z.lastChild.textContent='Acercar'},
        mira=e=>{const b=r.getBoundingClientRect();foto().style.transformOrigin=`${Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100))}% ${Math.max(0,Math.min(100,(e.clientY-b.top)/b.height*100))}%`},
        cerca=e=>{if(r.classList.contains('cerca'))return lejos();if(e)mira(e);r.classList.add('cerca');z.setAttribute('aria-pressed','true');z.lastChild.textContent='Alejar'},
        marca=()=>{if(K<2)return;q('.lz-n').textContent=`${i+1} de ${K}`;q('.an').disabled=!i;q('.si').disabled=i===K-1};
      va=n=>{if(n<0||n>=K||n===i)return;lejos();r.scrollTo({left:n*r.clientWidth,behavior:quieto?'auto':'smooth'})};
      i=Math.min(i,K-1);if(d.open)r.scrollLeft=i*r.clientWidth;marca();
      r.onscroll=()=>{const n=Math.round(r.scrollLeft/(r.clientWidth||1));if(n!==i){lejos();i=n;marca()}};
      r.onclick=cerca;r.onpointermove=x=>{if(r.classList.contains('cerca'))mira(x)};z.onclick=()=>cerca();
      if(K>1){q('.an').onclick=()=>va(i-1);q('.si').onclick=()=>va(i+1)}
      q('.lz-c button').onclick=()=>{compra=true;d.close()};
      d.querySelectorAll('.lz-d input').forEach(x=>x.onchange=()=>{const g=x.name.slice(3),o=[...$('ops').querySelectorAll('input')].find(y=>y.name===g&&y.value===x.value),y=q('.lz-d').scrollTop;if(!o)return;const antes=$('tir').innerHTML;o.checked=true;o.dispatchEvent(new Event('change',{bubbles:true}));if($('tir').innerHTML!==antes)i=0;arma();q('.lz-d').scrollTop=y;[...d.querySelectorAll('.lz-d input')].find(y=>y.name===x.name&&y.checked)?.focus({preventScroll:true})})};
    main.append(d);arma();const i0=i;d.showModal();q('.lz-r').scrollLeft=i0*q('.lz-r').clientWidth;self.Suave?.stop();document.documentElement.classList.add('trabada');q('#lzt').focus({preventScroll:true});
    d.onkeydown=x=>{const k={ArrowRight:1,ArrowLeft:-1}[x.key];if(k&&!x.target.closest('input')){x.preventDefault();va(i+k)}};
    d.addEventListener('click',x=>{if(x.target===d||x.target.closest('.cerrar'))d.close()});
    d.onclose=()=>{const t=$('tir');t.scrollTo({left:i*t.clientWidth,behavior:'instant'});document.documentElement.classList.remove('trabada');self.Suave?.start();d.remove();if(compra)$('ir').click();else $('amp').focus({preventScroll:true})}};
  $('amp').onclick=grande;$('tir').onclick=x=>{if(x.target.matches('img'))grande()};

  /* Opciones: la diferencia de precio va en el botón, y lo que no existe se apaga con el motivo */
  $('ops').innerHTML=G.map(g=>`<fieldset class="opciones"><legend><b>${W(g)}</b></legend>${vals(g).map((v,i)=>`<label><input type="radio" name="${g}" id="${g}${i}" value="${esc(v)}"${sel[g]===v?' checked':''}><span>${g==='color'?`<i class="col" style="background:${v==='Negro'?'#17181a':'#fff'}"></i>`:''}${esc(v)}<small></small></span></label>`).join('')}</fieldset>`).join('')+(G.length?'<p class="motivo" id="mo" hidden></p>':'');
  const opciones=()=>{const act=busca(sel);let falta=false;$('ops').querySelectorAll('input').forEach(i=>{const o=busca({...sel,[i.name]:i.value}),d=o?o.precio-act.precio:0,s=i.parentNode.querySelector('small');i.disabled=!o;falta||=!o;o?i.removeAttribute('aria-describedby'):i.setAttribute('aria-describedby','mo');s.textContent=d?`${d>0?'+':'−'} ${pesos(Math.abs(d))}`:'';s.hidden=!d});
    /* Hoy solo pasa en la banqueta */
    $('mo').hidden=!falta;$('mo').textContent=falta?'El tono roble solo viene con respaldo.':''};
  $('ops').querySelectorAll('input').forEach(i=>i.addEventListener('change',()=>{sel[i.name]=i.value;todo()}));

  /* Compra: un solo botón, que cambia si lo que cargaste no se puede comprar directo */
  const compra=()=>{const v=busca(sel);let txt=BOTON[p.camino],url='',res='',ok=false,falta=null;
    if(esDiv){const {ancho,techo,zona}=e.div,a=+ancho,mal=ancho&&!(a>=30&&a<=180);$('cda').classList.toggle('mal',!!mal);
      if(!ancho||!techo||!zona){falta=!ancho?'da':!techo?'techo0':'zona0'}
      const motivo=mal?(a<30?'Fabricamos desde 30 cm de ancho.':'Cada divisor llega hasta 180 cm.'):techo==='Más de 3 m'?'Con más de 3 m de techo hay que verlo antes.':techo==='No tengo techo'?'Sin techo va un modelo especial.':zona==='Fuera de CABA'?'Fuera de CABA cotizamos el envío antes de que pagues.':'';
      if(motivo){falta=null;txt='Consultar por WhatsApp';res=motivo+' Escribinos y lo resolvemos.';url=wa(`Hola, quiero un divisor.${ancho?` Ancho: ${ancho} cm.`:''}${techo?` Techo: ${techo.toLowerCase()}.`:''}${zona?` Zona: ${zona}.`:''} Ahora te mando fotos.`)}
      else if(!falta){ok=true;res=`Entra: ${a} cm de ancho y se fija a presión.`}}
    if(p.camino==='proyecto'){const {largo,alto}=e.cer;url=wa(`Hola, quiero cotizar: ${p.nombre}.${esCer&&largo?` Largo: ${largo} cm.`:''}${esCer&&alto?` Alto: ${alto} cm.`:''} Ahora te mando fotos del lugar.`)}
    $('pr').innerHTML=v?pesos(v.precio)+antes(p):'A cotizar';$('cq').innerHTML=v?`3 cuotas sin interés de ${pesos(v.precio/3)}`:'Te pasamos precio con las medidas y las fotos.';
    Envio.variante(main.querySelector('.envio'),String(v?.id||JSON.stringify(sel)));$('res').hidden=!res;$('res').textContent=res;$('res').classList.toggle('si',ok);
    $('fp').innerHTML=`<i>${esc(p.nombre)}</i>`+(v?pesos(v.precio)+`<small>3 cuotas de ${pesos(v.precio/3)}</small>`:'A cotizar');
    /* Es botón cuando agrega o pide un dato, y enlace cuando abre WhatsApp */
    for(let b of[$('ir'),$('fb')]){const tag=url&&!falta?'A':'BUTTON';if(b.tagName!==tag){const n=document.createElement(tag);n.id=b.id;n.className=b.className;if(tag==='BUTTON')n.type='button';b.replaceWith(n);b=n}
      b.textContent=falta?'Ver si entra':b.id==='fb'?txt.replace(' al carrito','').replace(' por WhatsApp',''):txt;if(tag==='A'){b.href=url;continue}
      b.onclick=falta?()=>{const i=$(falta);i.focus({preventScroll:true});(i.closest('fieldset')||i.closest('label')).scrollIntoView({block:'center',behavior:'smooth'});$('res').hidden=false;$('res').textContent={da:'Poné el ancho de tu balcón.',techo0:'Elegí la altura del techo.',zona0:'Elegí tu zona.'}[falta]}:()=>self.Carro?.suma({id:p.id,op:sel,det:esDiv?`${e.div.ancho} cm de ancho, techo de ${e.div.techo}, ${e.div.zona}`:''})}};

  /* Dibujo a escala dentro del ancho que tiene la persona */
  const dibu=()=>{const l=sel.largo&&+sel.largo.split(' ')[0],pr=sel.largo&&+sel.largo.match(/× (\d+)/)[1],largo=Math.min(900,Math.max(40,+e.cer.largo||300)),alto=Math.min(300,Math.max(40,+e.cer.alto||120));
    const d=p.id==='barra-minimal'?{tipo:'barra',ancho:l,alto:100,x:1}:p.id.startsWith('set')?{tipo:'set',ancho:l,alto:100,x:1}:p.id==='mesa-nido'?{tipo:'nido',ancho:50,alto:50}:esCer?{tipo:'cerramiento',ancho:largo,alto}:esDiv?{tipo:'divisor',ancho:Math.min(180,Math.max(30,+e.div.ancho||120)),alto:240}:p.id==='banqueta-minimal'?{tipo:'banqueta',ancho:sel.respaldo==='Con respaldo'?35:30,alto:75}:p.dibujo;
    if(!d){const o=f.fotos[1]||f.fotos[0];$('z').className='z conf';$('z').innerHTML=`<img src="${o.src}" alt="" loading="lazy">`;$('mt').innerHTML=p.camino==='proyecto'?`<a class="boton" href="${wa(`Hola, quiero cotizar: ${p.nombre}. Ahora te mando fotos del lugar.`)}">Mandar fotos y medidas</a>`:`<p>Pasanos el ancho de tu balcón y te decimos si entra.</p><a class="boton" href="${wa(`Hola, ¿qué medidas tiene ${p.nombre}? Mi balcón tiene `)}">Preguntar las medidas</a>`;return}
    const prof=pr||(m?.profundidad)||(p.id==='mesa-nido'?50:p.id==='banqueta-minimal'?d.ancho:0),libre=!esDiv&&!esCer,so=e.ancho-d.ancho;
    if(!$('mt').firstChild)$('mt').innerHTML=`${libre?`<div class="ran"><label for="es"><span>Ancho que tenés</span><output id="eo"></output></label><input type="range" id="es" min="20" max="250" step="5" value="${e.ancho||20}"><p id="so" class="so" role="status"></p></div>`:''}<i hidden></i>`;
    $('dl').innerHTML=(esCer?[['Largo',e.cer.largo?largo+' cm':'Ejemplo de 300 cm'],['Alto',e.cer.alto?alto+' cm':'Ejemplo de 120 cm']]:esDiv?[['Ancho','De 30 a 180 cm, justo para tu balcón'],['Alto','2,40 m de madera'],['Techo','De 1,80 a 3 m']]:[['Ancho',d.ancho+' cm'+(p.id==='mueble-de-guardado'?' como máximo':'')],...(prof?[['Profundidad',prof+' cm']]:[]),['Alto',d.x?'El de tu baranda':d.alto+' cm'],...(d.x?[['Baranda','De 2 a 22 cm de ancho']]:[]),...(p.id==='mesa-nido'?[['La chica','40 × 40 × 40 cm']]:[])]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    if(libre){const s=$('so');$('eo').textContent=e.ancho?e.ancho+' cm':'Movelo';$('es').style.setProperty('--v',(($('es').value-20)/230*100)+'%');s.className='so'+(!e.ancho?'':so<0?' mal':' si');s.textContent=!e.ancho?'Movelo y mirá cómo queda.':so<0?`No entra: te faltan ${-so} cm.`+(p.camino==='a-tu-medida'?' Se puede hacer más chico.':''):so?`Entra y te sobran ${so} cm.`:'Entra justo.';$('es').oninput=x=>{e.ancho=+x.target.value>20?+x.target.value:0;dibu()}}
    $('z').innerHTML=`<div role="img" aria-label="${esc(p.nombre)}${esDiv?'':', al lado de una persona de 1,70 m'}: ${d.ancho} cm de ancho${prof?`, ${prof} de profundidad`:''}${d.x?'':` y ${d.alto} de alto`}">${esDiv?Iso.divisor(d.ancho):Iso.medida({tipo:d.tipo,ancho:d.ancho,alto:d.alto,profundidad:prof,cotaAlto:!d.x,esp:libre?e.ancho:0})}</div>${esDiv?'':`<small>Dibujo a escala. La persona mide 1,70 m.</small>`}`};

  const todo=()=>{if(G.length)opciones();fotos();compra();dibu()};todo();
  main.querySelectorAll('[data-iso]').forEach(l=>{l.firstChild.innerHTML=Iso[l.dataset.iso]();const o=new IntersectionObserver(([x])=>{if(x.isIntersecting)l.classList.add('va');l.classList.toggle('quieta',!x.isIntersecting)},{threshold:.25});o.observe(l)});
  if(esDiv){$('da').oninput=x=>{x.target.value=e.div.ancho=x.target.value.replace(/\D/g,'');compra();dibu()};['techo','zona'].forEach(k=>main.querySelectorAll(`[name=${k}]`).forEach(i=>i.onchange=()=>{e.div[k]=i.value;compra()}))}
  if(esCer)[['cl','largo'],['ca','alto']].forEach(([i,k])=>$(i).oninput=x=>{x.target.value=e.cer[k]=x.target.value.replace(/\D/g,'');compra();dibu()});
  /* La barra aparece al empezar a bajar, cuando el botón de compra no está a la vista */
  let botonVe=true,pieVe=false,cerrada=false;try{cerrada=sessionStorage.getItem('sinbarra')==='1'}catch{}
  /* Aparece cuando el botón de comprar queda fuera de vista. Se esconde en el pie, para no taparlo, y si la persona la cierra no vuelve en esa visita */
  const pie=document.querySelector('.pie'),barra=()=>$('fij').classList.toggle('ver',!cerrada&&!botonVe&&!pieVe&&scrollY>120);ojo=new IntersectionObserver(L=>{L.forEach(x=>{if(x.target===pie)pieVe=x.isIntersecting;else botonVe=x.isIntersecting});barra()});ojo.observe($('irw'));if(pie)ojo.observe(pie);
  $('fx').onclick=()=>{cerrada=true;try{sessionStorage.setItem('sinbarra','1')}catch{}barra();$('ir').focus({preventScroll:true})};addEventListener('scroll',barra,{passive:true});ojo.fin=()=>removeEventListener('scroll',barra);
}

/* ---------- Rutas ---------- */
document.querySelector('.salta').addEventListener('click',x=>{x.preventDefault();main.focus()});
const ruta=(foco,y=0)=>{ojo?.disconnect();ojo?.fin?.();ojo=null;$('fij').classList.remove('ver');const h=location.hash.slice(1),p=P.find(x=>x.id===h);document.body.classList.toggle('f',!!p);document.documentElement.classList.remove('trabada');self.Suave?.start();p?ficha(p):lista(h);self.Seo?.(p?p.id:SOL[h]?h:'tienda',p?{producto:p,fotos:F[p.id].fotos}:{});if(foco){scrollTo(0,y);main.focus({preventScroll:true})}};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const arranca=d=>{if(d&&d.e)e=Object.assign(e,d.e);window.claude?.hot?.snapshot?.(()=>({e}));
  Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,b])=>{P=a.productos;F=b;self.Mov?Mov.rutas(y=>ruta(true,y)):addEventListener('hashchange',()=>ruta(true));ruta(false);self.Mov?.fotos();self.Esc?.()}).catch(x=>{console.error(x);main.innerHTML=`<div class="vacio x"><h1 style="font-size:var(--t-titulo)">No pudimos cargar la tienda</h1><p>Revisá la conexión y probá de nuevo.</p><button class="boton" type="button" onclick="location.reload()">Probar de nuevo</button></div>`})};
matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('anima');
window.claude?.hot?.ready?window.claude.hot.ready(arranca):arranca();
}

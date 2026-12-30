/* Tienda y fichas. Dos plantillas: lista() y ficha(). Los datos salen de productos.json y fichas.json. */
{
const TIENDA='https://minimalcrea.mitiendanube.com',$=i=>document.getElementById(i),main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pesos=v=>'$'+Math.round(v).toLocaleString('es-AR'),wa=t=>'https://wa.me/541158580495?text='+encodeURIComponent(t);
const SOL={ofertas:['Ofertas','Lo más nuevo en hierro, con 10% menos.'],privacidad:['Que no me vean','Divisores y cerramientos para que el balcón vuelva a ser tuyo.'],guardado:['Dónde guardar','Lugar para lo que hoy está a la vista.'],'tapar-el-aire':['Tapar el aire','El equipo deja de verse y sigue ventilando.'],'comer-afuera':['Comer afuera','Barras, banquetas y mesas que se corren o se pliegan.']};
const PRECIO=[['','Todos'],['0-200000','Hasta $200.000'],['200000-700000','$200.000 a $700.000'],['700000-9e9','Más de $700.000'],['c','A cotizar']];
const BOTON={comprar:'Agregar al carrito','a-tu-medida':'Comprar y coordinar medidas',proyecto:'Cotizar por WhatsApp'};
let P=[],F={},e={precio:'',ancho:0,op:{},div:{ancho:'',techo:'',zona:''},cer:{largo:'',alto:''}},ojo;

const minimo=p=>Math.min(...p.variantes.map(v=>v.precio));
const precio=p=>!p.variantes.length?'A cotizar':(new Set(p.variantes.map(v=>v.precio)).size>1?'desde ':'')+pesos(minimo(p));
const medida=p=>{const m=p.medidasCm,l=[...new Set(p.variantes.map(v=>v.opciones.largo).filter(Boolean))];
  if(p.id.startsWith('divisor'))return'De 30 a 180 cm de ancho';if(p.camino==='proyecto')return'A tu medida';
  if(l.length)return(p.id.startsWith('set')?'Barra de ':'')+l.join(' o ');
  if(m?.ancho)return`${m.ancho} × ${m.profundidad} × ${m.alto} cm`;if(m?.grande)return m.grande+' cm la grande';if(m?.alto)return m.alto+' cm de alto';return''};
const baja=p=>p.antes?Math.round((1-minimo(p)/p.antes)*100):0,antes=p=>p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:'';
const tarjeta=p=>{const f=F[p.id],w=f.anchoMin,d=p.dibujo;
  return`<a class="tarjeta" href="#${p.id}"><div class="foto">${p.antes?`<span class="promo">${baja(p)}% menos</span>`:''}<img src="${f.fotos[0].src}" alt="${esc(f.fotos[0].alt)}" loading="lazy">${d?`<div class="plano">${dibujo({...d,nombre:p.nombre},{lienzo:Math.max(110,d.ancho)})}</div>`:''}</div><div class="tx"><b>${esc(p.nombre)}</b><span class="medida">${esc(medida(p))||'<span class="falta">Faltan medidas</span>'}</span><span class="precio">${precio(p)}${antes(p)}</span>${p.variantes.length?`<span class="cuotas">3 cuotas sin interés de ${pesos(minimo(p)/3)}</span>`:''}${f.entrega?`<span class="cuotas">Entrega en ${f.entrega}</span>`:''}${e.ancho&&w?`<span class="entra"><i style="--w:${Math.min(100,w/e.ancho*100)}%"></i>${p.id.startsWith('divisor')?'Se hace del ancho justo':w===e.ancho?'Entra justo':`Te sobran ${e.ancho-w} cm`}</span>`:''}</div></a>`};

/* ---------- Lista ---------- */
function lista(sol){
  const [t,b]=SOL[sol]||['Tienda','Decinos cuánto lugar tenés y te mostramos lo que entra.'];document.title=t+', Minimalcrea';
  main.innerHTML=`<div class="cab x"><h1>${t}</h1><p>${b}</p></div><div class="x"><div class="fil"><div><b id="lq">Qué querés resolver</b><nav class="fila" aria-labelledby="lq"><a class="chip" href="#tienda"${SOL[sol]?'':' aria-current="page"'}>Todo</a>${Object.entries(SOL).map(([k,v])=>`<a class="chip" href="#${k}"${k===sol?' aria-current="page"':''}>${v[0]}</a>`).join('')}</nav></div>
<fieldset class="opciones" style="display:block"><legend>Precio</legend><div class="fila">${PRECIO.map(([v,n],i)=>`<label><input type="radio" name="precio" id="p${i}" value="${v}"${v===e.precio?' checked':''}><span>${n}</span></label>`).join('')}</div></fieldset>
<div class="ran"><label for="an"><span>Ancho que tenés</span><output id="ao"></output></label><input type="range" id="an" min="20" max="200" step="10" value="${e.ancho||20}"></div></div><div class="cue"><p id="cu" role="status"></p><button class="txt-b" id="li" type="button">Borrar filtros</button></div><div id="gr"></div></div><div class="fin x"><h2 style="font-size:var(--t-subtitulo)">¿No encontrás lo que buscás?</h2><p>Lo diseñamos para tu balcón.</p><a class="boton segundo" href="#muebles-a-medida">Ver muebles a medida</a></div>`;
  const pinta=()=>{
    $('ao').textContent=e.ancho?e.ancho+' cm':'Cualquiera';$('li').hidden=!e.precio&&!e.ancho;$('an').setAttribute('aria-valuetext',e.ancho?e.ancho+' centímetros':'Cualquiera');
    const [a,z]=e.precio.split('-').map(Number),base=P.filter(p=>(!SOL[sol]||(sol==='ofertas'?p.antes:p.soluciones.includes(sol)))&&(!e.precio||(e.precio==='c'?!p.variantes.length:p.variantes.some(v=>v.precio>a&&v.precio<=z||a===0&&v.precio<=z))));
    const libre=p=>p.camino==='proyecto',si=base.filter(p=>!e.ancho||libre(p)||F[p.id].anchoMin&&F[p.id].anchoMin<=e.ancho),duda=e.ancho?base.filter(p=>!libre(p)&&!F[p.id].anchoMin):[];
    $('cu').textContent=(si.length===1?'1 producto':si.length+' productos')+(e.ancho?(si.length===1?' entra':' entran')+` en ${e.ancho} cm`:'');
    $('gr').innerHTML=(si.length?`<div class="gri">${si.map(tarjeta).join('')}</div>`:`<div class="vacio"><p>No hay nada con esos filtros. Probá con otro precio o más ancho, o pedilo a medida.</p><a class="boton" href="${wa(`Hola, busco algo para mi balcón${SOL[sol]?` (${SOL[sol][0].toLowerCase()})`:''}${e.ancho?` y tengo ${e.ancho} cm de ancho`:''}.`)}">Consultar por WhatsApp</a></div>`)+(duda.length?`<h2 style="font-size:var(--t-subtitulo);margin:48px 0 16px">Preguntanos si entran</h2><div class="gri">${duda.map(tarjeta).join('')}</div>`:'')};
  main.querySelectorAll('[name=precio]').forEach(i=>i.addEventListener('change',()=>{e.precio=i.value;pinta()}));
  $('an').addEventListener('input',x=>{e.ancho=+x.target.value>20?+x.target.value:0;pinta()});
  $('li').addEventListener('click',()=>{e.precio='';e.ancho=0;$('p0').checked=true;$('an').value=20;pinta();$('an').focus()});
  pinta();
  const act=main.querySelector('.chip[aria-current]');if(act)act.parentNode.scrollLeft=act.offsetLeft-20;
}

/* ---------- Ficha ---------- */
function ficha(p){
  const f=F[p.id],G=[...new Set(p.variantes.flatMap(v=>Object.keys(v.opciones)))],esDiv=p.id.startsWith('divisor'),esCer=p.id.startsWith('cerramientos'),W=n=>n[0].toUpperCase()+n.slice(1);
  const sel=e.op[p.id]??={...p.variantes[0]?.opciones};document.title=p.nombre+', Minimalcrea';
  const vals=g=>[...new Set(p.variantes.map(v=>v.opciones[g]))],busca=o=>p.variantes.find(v=>G.every(g=>v.opciones[g]===o[g]));
  const m=p.medidasCm,obras=f.obras;
  main.innerHTML=`<article><div class="fic"><div class="gal" id="gal"><div class="tir" id="tir" tabindex="0" role="group" aria-label="Fotos, usá las flechas"></div><div class="min" id="min"></div></div>
<div class="dat"><a class="vol" href="#${p.soluciones[0]||'tienda'}">${p.soluciones[0]?SOL[p.soluciones[0]][0]:'Tienda'}</a><h1>${esc(p.nombre)}</h1><p class="lin">${esc(p.linea)}</p><p class="pre" id="pr"></p><p class="not" id="cq"></p><div id="ops"></div>
${esDiv?`<label class="campo" id="cda"><span>Ancho de tu balcón, en cm</span><input id="da" inputmode="numeric" maxlength="3" placeholder="Entre 30 y 180" value="${esc(e.div.ancho)}"><small>De pared a baranda, o entre paredes.</small></label>${[['techo','¿A qué altura está el techo?',['1,80 a 3 m','Más de 3 m','No tengo techo']],['zona','¿Dónde vivís?',['CABA','Fuera de CABA']]].map(([k,t,o])=>`<fieldset class="opciones"><legend><b>${t}</b></legend>${o.map((v,i)=>`<label><input type="radio" name="${k}" id="${k}${i}" value="${v}"${e.div[k]===v?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`).join('')}`:''}
${esCer?`<div class="par"><label class="campo"><span>Largo total, en cm</span><input id="cl" inputmode="numeric" maxlength="4" value="${esc(e.cer.largo)}"></label><label class="campo"><span>Alto total, en cm</span><input id="ca" inputmode="numeric" maxlength="3" value="${esc(e.cer.alto)}"></label></div><p class="motivo">Si no las sabés, dejalas vacías.</p>`:''}
<p class="res" id="res" role="status" hidden></p><a class="boton ir" id="ir" href="#"></a><ul class="lis">${f.instala?`<li>${f.instala} <span class="falta">Confirmar vigencia</span></li>`:p.camino==='proyecto'?'':'<li><span class="falta">Falta: costo de envío e instalación</span></li>'}<li>${f.entrega?'Entrega en '+f.entrega:`<span class="falta">Falta: plazo de entrega</span>`}</li>${p.camino==='proyecto'?'<li>Las fotos se mandan en el chat de WhatsApp.</li>':'<li>Pagás con tarjeta, Pago Fácil o Rapipago</li>'}</ul></div></div>
<section class="med x"><div class="t"><h2>${p.camino==='proyecto'?'A tu medida':'¿Me entra?'}</h2><p style="font-size:var(--t-bajada);max-width:46ch">${esc(f.para)}</p><div id="mt"></div></div><div class="z" id="z"></div></section>
<section class="dos x"><div><h3>Materiales y cuidado</h3>${f.cuidado.length?`<ul>${f.cuidado.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:'<p><span class="falta">Falta: de qué está hecha</span></p>'}</div><div><h3>Después de ${p.camino==='proyecto'?'escribirnos':'comprar'}</h3>${p.camino==='comprar'?'<p><span class="falta">Falta: cómo se coordina la entrega</span></p>':p.camino==='proyecto'?'<p>Vemos tus fotos y medidas y te pasamos una propuesta con precio. Recién ahí decidís.</p>':'<p>Te escribimos por WhatsApp para pedirte dos fotos y las medidas. Si falta algún dato, te avisamos.</p>'}</div></section>
${self.Videos?.(p.id)?`<section class="x" style="padding-block:var(--seccion)"><h2 style="font-size:var(--t-titulo)">Miralo en video</h2>${Videos(p.id)}</section>`:''}
${obras.length?`<section class="obr"><h2 class="x">En balcones reales</h2><div class="r" tabindex="0" role="group" aria-label="Fotos de obras">${obras.map(o=>`<img src="${o.src}" alt="${esc(o.alt)}" loading="lazy">`).join('')}</div></section>`:''}
<section class="com x${f.preguntas.length?'':' solo'}"${obras.length?' style="padding-top:0"':''}>${f.preguntas.length?`<div class="preg"><h2>Preguntas</h2>${f.preguntas.map(([q,a],i)=>`<details${i?'':' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`:''}<div><h2>Va bien con</h2><div class="gri">${f.combina.map(c=>tarjeta(P.find(x=>x.id===c))).join('')}</div></div></section></article>`;

  /* Galería: las fotos siguen a la variante elegida */
  let clave='';const fotos=()=>{const L=f.fotos.filter(x=>Object.entries(x.si||{}).every(([k,v])=>sel[k]===v)),k=L.map(x=>x.src).join();if(k===clave)return;clave=k;const t=$('tir');
    t.innerHTML=L.map((x,i)=>`<img src="${x.src}" alt="${esc(x.alt)}"${i?' loading="lazy"':''}>`).join('');t.scrollLeft=0;$('min').innerHTML=L.length>1?L.map((x,i)=>`<button type="button" aria-label="Foto ${i+1}"><img src="${x.src}" alt=""></button>`).join(''):'';
    const marca=()=>{const i=Math.round(t.scrollLeft/t.clientWidth);$('gal').dataset.n=`${i+1} de ${L.length}`;[...$('min').children].forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
    const va=i=>t.scrollTo({left:i*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    t.onscroll=marca;[...$('min').children].forEach((b,i)=>b.onclick=()=>va(i));t.onkeydown=x=>{const d={ArrowRight:1,ArrowLeft:-1}[x.key];if(d){x.preventDefault();va(Math.max(0,Math.min(L.length-1,Math.round(t.scrollLeft/t.clientWidth)+d)))}};marca()};

  /* Opciones: la diferencia de precio va en el botón, y lo que no existe se apaga con el motivo */
  $('ops').innerHTML=G.map(g=>`<fieldset class="opciones"><legend><b>${W(g)}</b></legend>${vals(g).map((v,i)=>`<label><input type="radio" name="${g}" id="${g}${i}" value="${esc(v)}"${sel[g]===v?' checked':''}><span>${g==='color'?`<i class="col" style="background:${v==='Negro'?'#17181a':'#fff'}"></i>`:''}${esc(v)}<small></small></span></label>`).join('')}</fieldset>`).join('')+(G.length?'<p class="motivo" id="mo" hidden></p>':'');
  const opciones=()=>{const act=busca(sel);let falta=false;$('ops').querySelectorAll('input').forEach(i=>{const o=busca({...sel,[i.name]:i.value}),d=o?o.precio-act.precio:0,s=i.parentNode.querySelector('small');i.disabled=!o;falta||=!o;o?i.removeAttribute('aria-describedby'):i.setAttribute('aria-describedby','mo');s.textContent=d?`${d>0?'+':'−'} ${pesos(Math.abs(d))}`:'';s.hidden=!d});
    /* Hoy solo pasa en la banqueta */
    $('mo').hidden=!falta;$('mo').textContent=falta?'El tono roble solo viene con respaldo.':''};
  $('ops').querySelectorAll('input').forEach(i=>i.addEventListener('change',()=>{sel[i.name]=i.value;todo()}));

  /* Compra: un solo botón, que cambia si lo que cargaste no se puede comprar directo */
  const compra=()=>{const v=busca(sel);let txt=BOTON[p.camino],url=v?TIENDA+v.origen:'',res='',ok=false,falta=null;
    if(esDiv){const {ancho,techo,zona}=e.div,a=+ancho,mal=ancho&&!(a>=30&&a<=180);$('cda').classList.toggle('mal',!!mal);
      if(!ancho||!techo||!zona){falta=!ancho?'da':!techo?'techo0':'zona0'}
      const motivo=mal?(a<30?'Fabricamos desde 30 cm de ancho.':'Cada divisor llega hasta 180 cm.'):techo==='Más de 3 m'?'Con más de 3 m de techo hay que verlo antes.':techo==='No tengo techo'?'Sin techo va un modelo especial.':zona==='Fuera de CABA'?'Fuera de CABA cotizamos el envío antes de que pagues.':'';
      if(motivo){falta=null;txt='Consultar por WhatsApp';res=motivo+' Escribinos y lo resolvemos.';url=wa(`Hola, quiero un divisor.${ancho?` Ancho: ${ancho} cm.`:''}${techo?` Techo: ${techo.toLowerCase()}.`:''}${zona?` Zona: ${zona}.`:''} Ahora te mando fotos.`)}
      else if(!falta){ok=true;res=`Entra: ${a} cm de ancho y se fija a presión.`}}
    if(p.camino==='proyecto'){const {largo,alto}=e.cer;url=wa(`Hola, quiero cotizar: ${p.nombre}.${esCer&&largo?` Largo: ${largo} cm.`:''}${esCer&&alto?` Alto: ${alto} cm.`:''} Ahora te mando fotos del lugar.`)}
    $('pr').innerHTML=v?pesos(v.precio)+antes(p):'A cotizar';$('cq').innerHTML=v?`3 cuotas sin interés de ${pesos(v.precio/3)}${esDiv?' <span class="falta">Confirmar: ¿mismo precio en todo ancho?</span>':''}`:'Te pasamos precio con las medidas y las fotos.';
    $('res').hidden=!res;$('res').textContent=res;$('res').classList.toggle('si',ok);
    $('fp').innerHTML=(v?pesos(v.precio):'A cotizar')+(v?`<small>3 de ${pesos(v.precio/3)}</small>`:'');
    for(const b of[$('ir'),$('fb')]){b.textContent=falta?'Ver si entra':b.id==='fb'?txt.replace('Comprar y coordinar medidas','Comprar').replace('Cotizar por WhatsApp','Cotizar').replace('Consultar por WhatsApp','Consultar'):txt;b.href=falta?'#'+p.id:url;b.onclick=falta?x=>{x.preventDefault();const i=$(falta);i.focus({preventScroll:true});(i.closest('fieldset')||i.closest('label')).scrollIntoView({block:'center',behavior:'smooth'});$('res').hidden=false;$('res').textContent={da:'Poné el ancho de tu balcón.',techo0:'Elegí la altura del techo.',zona0:'Elegí tu zona.'}[falta]}:null}};

  /* Dibujo a escala dentro del ancho que tiene la persona */
  const dibu=()=>{const l=sel.largo&&+sel.largo.split(' ')[0],pr=sel.largo&&+sel.largo.match(/× (\d+)/)[1],largo=Math.min(900,Math.max(40,+e.cer.largo||300)),alto=Math.min(300,Math.max(40,+e.cer.alto||120));
    const d=p.id==='barra-minimal'?{tipo:'barra',ancho:l,alto:100,x:1}:p.id.startsWith('set')?{tipo:'set',ancho:l,alto:100,x:1}:p.id==='mesa-nido'?{tipo:'nido',ancho:50,alto:50}:esCer?{tipo:'cerramiento',ancho:largo,alto}:esDiv?{tipo:'divisor',ancho:Math.min(180,Math.max(30,+e.div.ancho||120)),alto:240}:p.id==='banqueta-minimal'?{tipo:'banqueta',ancho:sel.respaldo==='Con respaldo'?35:30,alto:75}:p.dibujo;
    if(!d){$('z').innerHTML='';$('mt').innerHTML=p.camino==='proyecto'?'':`<p><span class="falta">Faltan medidas</span></p><a class="boton segundo" href="${wa(`Hola, ¿qué medidas tiene ${p.nombre}?`)}">Preguntar las medidas</a>`;return}
    const prof=pr||(m?.profundidad)||(p.id==='mesa-nido'?50:p.id==='banqueta-minimal'?d.ancho:0),libre=!esDiv&&!esCer,esp=libre?Math.max(d.ancho,e.ancho):0,so=e.ancho-d.ancho;
    if(!$('es')||!libre)$('mt').innerHTML=`<dl id="dl"></dl>${libre?`<div class="ran"><label for="es"><span>Ancho que tenés</span><output id="eo"></output></label><input type="range" id="es" min="20" max="250" step="5" value="${e.ancho||20}"><p id="so" role="status" style="font-weight:600;margin:4px 0 0"></p></div>${prof?'<div class="pl" id="pl"></div>':''}`:''}`;
    $('dl').innerHTML=(esCer?[['Largo',e.cer.largo?largo+' cm':'Ejemplo de 300 cm'],['Alto',e.cer.alto?alto+' cm':'Ejemplo de 120 cm']]:esDiv?[['Ancho','De 30 a 180 cm, justo para tu balcón'],['Alto','2,40 m de madera'],['Techo','De 1,80 a 3 m']]:[['Ancho',d.ancho+' cm'+(p.id==='mueble-de-guardado'?' como máximo':'')],...(prof?[['Profundidad',prof+' cm']]:[]),['Alto',d.x?'El de tu baranda':d.alto+' cm'],...(d.x?[['Baranda','De 2 a 22 cm de ancho']]:[]),...(p.id==='mesa-nido'?[['La chica','40 × 40 × 40 cm']]:[])]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
    if(libre){$('eo').textContent=e.ancho?e.ancho+' cm':'Movelo';$('so').textContent=!e.ancho?'':so<0?`No entra: te faltan ${-so} cm.`+(p.camino==='a-tu-medida'?' Se puede hacer más chico.':''):so?`Entra y te sobran ${so} cm.`:'Entra justo.';$('es').oninput=x=>{e.ancho=+x.target.value>20?+x.target.value:0;dibu()};if($('pl'))$('pl').innerHTML=planta({ancho:d.ancho,profundidad:prof,nombre:p.nombre})}
    $('z').innerHTML=dibujo({tipo:d.tipo,ancho:d.ancho,alto:d.alto,nombre:p.nombre},{persona:true,cotas:true,cotaAlto:!d.x,lienzo:libre?Math.max(140,esp):esDiv?180:d.ancho,espacio:e.ancho&&libre?e.ancho:0})};

  const todo=()=>{if(G.length)opciones();fotos();compra();dibu()};todo();
  if(esDiv){$('da').oninput=x=>{x.target.value=e.div.ancho=x.target.value.replace(/\D/g,'');compra();dibu()};['techo','zona'].forEach(k=>main.querySelectorAll(`[name=${k}]`).forEach(i=>i.onchange=()=>{e.div[k]=i.value;compra()}))}
  if(esCer)[['cl','largo'],['ca','alto']].forEach(([i,k])=>$(i).oninput=x=>{x.target.value=e.cer[k]=x.target.value.replace(/\D/g,'');compra();dibu()});
  ojo=new IntersectionObserver(([x])=>$('fij').classList.toggle('ver',!x.isIntersecting));ojo.observe($('ir'));
}

/* ---------- Rutas ---------- */
document.querySelector('.salta').addEventListener('click',x=>{x.preventDefault();main.focus()});
const ruta=(foco,y=0)=>{ojo?.disconnect();ojo=null;$('fij').classList.remove('ver');const h=location.hash.slice(1),p=P.find(x=>x.id===h);document.body.classList.toggle('f',!!p);p?ficha(p):lista(h);self.Seo?.(p?p.id:SOL[h]?h:'tienda',p?{producto:p,fotos:F[p.id].fotos}:{});if(foco){scrollTo(0,y);main.focus({preventScroll:true})}};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const arranca=d=>{if(d&&d.e)e=Object.assign(e,d.e);window.claude?.hot?.snapshot?.(()=>({e}));
  Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,b])=>{P=a.productos;F=b;self.Mov?Mov.rutas(y=>ruta(true,y)):addEventListener('hashchange',()=>ruta(true));ruta(false);self.Mov?.fotos();self.Esc?.()}).catch(x=>{console.error(x);main.innerHTML=`<div class="vacio x"><h1 style="font-size:var(--t-titulo)">No pudimos cargar la tienda</h1><p>Recargá la página o mirá los productos en la tienda actual.</p><a class="boton" href="${TIENDA}/productos/">Ir a la tienda</a></div>`})};
window.claude?.hot?.ready?window.claude.hot.ready(arranca):arranca();
}

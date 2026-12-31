/* Buscador: entiende frases como "mesa blanca hasta 100 mil" o "algo para plantas en 60 cm".
   Todo pasa en el navegador con productos.json, fichas.json y obras.json: no manda lo que se escribe a ningún lado */
{const $=i=>document.getElementById(i),D=$('busca'),q=$('bq'),base=document.querySelector('[data-tienda]').href.split('#')[0],
INI='index.html',PRO='proyectos.html',
pl=s=>s.normalize('NFC').replace(/[À-ÿ]/g,c=>c.normalize('NFD')[0]).toLowerCase(),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),wa=t=>'https://wa.me/541158580495?text='+encodeURIComponent(t);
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
IR=[['Cotizar a medida',PRO+'#cotizar',/medida|cotiz|presup|disen|foto/],['Estudio y taller',PRO+'#estudio',/estudio|taller|direcc|donde|local|arquitect|mau$/],['Ver las ofertas',base+'#ofertas',/ofert|promo|descuent|rebaj/]];
const VACIAS=new Set('a al algo ante busco buscar con como cual cuanto cuesta de del el en es esta este esto entra entre estoy hay la las lo los me mi mis necesito no para pero por que quepa quiero quisiera se sea si sin sobre son su sus tengo tener tiene tenga todo todos un una uno unas unos y ya o hasta menos mas balcon balcones terraza espacio lugar mueble muebles precio pesos plata poco afuera exterior queda quedan hacen hace venden vende donde'.split(' '));
const COLOR={blanc:'Blanco',negr:'Negro'},MAD={pino:'Pino',eucalipt:'Eucalipto',roble:'Pino teñido tono roble'};
let L,voc=[];
const raiz=w=>w.length>4?w.replace(/(es|s)$/,''):w,pal=s=>pl(s).split(/[^a-z0-9ñ]+/).filter(w=>w.length>1).map(raiz);
const carga=()=>L??=Promise.all(['productos.json','fichas.json','obras.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,F,O])=>{const T=a.productos.map((p,i)=>({p,i,F:F[p.id],n:pal(p.nombre),t:pal(p.linea+' '+p.material+' '+p.variantes.flatMap(v=>Object.values(v.opciones)).join(' ')),c:pal(F[p.id].para)}));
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
const punto=(x,w)=>{const en=(l)=>l.some(y=>y===w||w.length>2&&y.startsWith(w));let s=en(x.n)?6:en(x.t)?2:en(x.c)?1:0;for(const[r,m]of IDEA)if(r.test(w)&&m[x.p.id])s=Math.max(s,m[x.p.id]);return s};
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
const fila=(x,W=[])=>{const{p,V}=x,m=V.map(v=>v.precio),d=new Set(m).size>1,o=V.length&&V.length<p.variantes.length?V[0].opciones:null;return`<li><a href="${base}#${p.id}"${o?` data-op="${esc(JSON.stringify({id:p.id,op:o}))}"`:''}><img src="${foto(x)}" alt="" width="64" height="64"><span><b>${marca(p.nombre,W)}</b>${m.length?(d?'desde ':'')+pesos(Math.min(...m))+(p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:''):'A cotizar'}${x.nota?`<em>${x.nota}</em>`:''}</span></a></li>`};
/* Al abrir, antes de escribir: lo último buscado, ideas y los más vendidos */
const empieza=B=>{const U=ult();$('bi').innerHTML=(U.length?`<div class="bt"><h3>Buscaste hace poco</h3><button type="button" id="bb">Borrar</button></div><ul class="sg">${U.map(x=>`<li><button type="button" data-q="${esc(x)}">${RE}<span>${esc(x)}</span>${IZ}</button></li>`).join('')}</ul>`:'')+`<h3>¿Qué necesitás?</h3><div class="bf ab">${EJ.map(x=>`<button type="button" data-q="${x}">${x}</button>`).join('')}</div><h3>Lo que más se vende</h3><ul>${VEN.map(i=>B.T.find(x=>x.p.id===i)).map(x=>fila({...x,V:x.p.variantes})).join('')}</ul>`};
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
  $('bo').innerHTML=(mas?`${ju.length?'<h3>También te puede servir</h3>':''}<ul>${obras.map(({o})=>`<li><a href="${PRO}#${o.id}"><img src="${o.fotos[0]}" alt="" width="64" height="64"><span><b>${esc(o.nombre)}</b>Proyecto</span></a></li>`).join('')}${d.map(x=>`<li><a href="${INI}#${x[0]}"><i aria-hidden="true">?</i><span><b>${x[1]}</b>Pregunta</span></a></li>`).join('')}${ir.map(x=>`<li><a href="${x[1]}"><i>${FL}</i><span><b>${x[0]}</b></span></a></li>`).join('')}</ul>`:'')+(!ju.length&&!mas&&!sigue?`<p>Lo podemos diseñar para tu balcón.</p><div class="bz"><a class="boton" href="${PRO}#cotizar">Cotizar a medida</a><a class="boton segundo" target="_blank" rel="noopener" href="${wa(`Hola, busco esto para mi balcón: ${s.trim()}`)}">Preguntar por WhatsApp</a></div>`:'')
}).catch(e=>{console.error(e);L=null;$('bi').hidden=true;$('br').hidden=false;$('bn').textContent='No pudimos cargar los productos. Probá de nuevo.'})};
const pon=t=>{q.value=t;q.focus({preventScroll:true});q.setSelectionRange(t.length,t.length);clearTimeout(orden);$('bp').scrollTop=0;return ve()};
/* Se abre en el lugar del encabezado: el campo crece desde la lupa hasta ocupar todo el ancho */
const H=document.documentElement,lu=$('lupa'),quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vv=self.visualViewport,mide=()=>D.style.setProperty('--alto',Math.round(vv?vv.height:innerHeight)+'px');
const crece=v=>{const c=$('bc').getBoundingClientRect(),r=lu.getBoundingClientRect(),y=(c.height-r.height)/2,z=`inset(${y}px ${Math.max(0,c.right-r.right)}px ${y}px ${Math.max(0,r.left-c.left)}px round 99px)`,k=[{clipPath:z},{clipPath:'inset(0 0 0 0 round 99px)'}];return $('bc').animate(v?k:k.reverse(),{duration:v?380:220,easing:'cubic-bezier(.3,.9,.2,1)'})};
const abre=()=>{D.style.setProperty('--arriba',Math.max(0,Math.round(document.querySelector('.enc').getBoundingClientRect().top))+'px');mide();D.classList.remove('sale');D.showModal();q.focus({preventScroll:true});ve();H.classList.add('trabada');self.Suave?.stop();if(!quieto())crece(true)};
const cierra=()=>{if(quieto()||D.classList.contains('sale'))return D.close();D.classList.add('sale');crece(false).finished.catch(()=>{}).then(()=>D.close())};
lu.addEventListener('pointerdown',()=>carga().catch(()=>{L=null}));lu.addEventListener('click',abre);vv?.addEventListener('resize',()=>D.open&&mide());
D.addEventListener('close',()=>{D.classList.remove('sale');q.value='';H.classList.remove('trabada');self.Suave?.start();lu.focus({preventScroll:true})});D.addEventListener('cancel',e=>{e.preventDefault();cierra()});
$('bv').addEventListener('click',cierra);$('bx').addEventListener('click',()=>pon(''));D.querySelector('form').addEventListener('submit',e=>e.preventDefault());
q.addEventListener('input',()=>{$('bx').hidden=!q.value;clearTimeout(orden);orden=setTimeout(()=>{$('bp').scrollTop=0;ve()},80)});
/* Al recorrer los resultados con el dedo se guarda el teclado */
$('bp').addEventListener('touchmove',()=>{if(document.activeElement===q)q.blur()},{passive:true});
D.addEventListener('click',e=>{if(e.target===D)return cierra();const a=e.target.closest('a'),b=e.target.closest('.bp button');
  if(a){anota();if(a.dataset.op)try{sessionStorage.setItem('elige',a.dataset.op)}catch{}if(!a.target)D.close();return}
  if(!b)return;if(b.id==='bb'){try{localStorage.removeItem('busquedas')}catch{}pon('')}else if(b.dataset.q)pon(b.dataset.q);else if(b.dataset.suma)pon(q.value.trim()+' '+b.dataset.suma);else if(b.dataset.a)pon((q.value.slice(0,b.dataset.de)+' '+q.value.slice(b.dataset.a)).replace(/\s+/g,' ').trim())});
/* Escape borra y después cierra. Enter muestra los resultados. Las flechas los recorren */
D.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();q.value?pon(''):cierra();return}const A=[...D.querySelectorAll('.bp .sg button,.bp li a')].filter(x=>x.offsetParent),i=A.indexOf(document.activeElement);
  if(e.key==='Enter'&&e.target===q){e.preventDefault();clearTimeout(orden);if(!q.value.trim())return;anota();ve().then(()=>matchMedia('(hover:hover)').matches?D.querySelector('#bl a,#bo a')?.focus():q.blur())}
  else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&(i>-1||e.target===q)){e.preventDefault();const k=i+(e.key==='ArrowDown'?1:-1);k<0?q.focus():A[Math.min(k,A.length-1)]?.focus()}})}

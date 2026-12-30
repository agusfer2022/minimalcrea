/* Abre y cierra el panel del menú: clic, Escape, clic afuera y salida con teclado */
{const enc=document.querySelector('.enc'),pan=enc.querySelector('.panel'),bs=[...enc.querySelectorAll('[aria-controls=panel]')];
const H=document.documentElement,pon=v=>{if(v===!pan.hidden)return;if(v)enc.style.setProperty('--pt',Math.round(enc.getBoundingClientRect().bottom)+'px');pan.hidden=!v;H.classList.toggle('menu',v);v?self.Suave?.stop():self.Suave?.start();bs.forEach(b=>b.setAttribute('aria-expanded',v));enc.querySelector('.abre').setAttribute('aria-label',v?'Cerrar menú':'Menú')};
bs.forEach(b=>b.addEventListener('click',()=>pon(pan.hidden)));
/* Marca en el menú dónde está la persona */
const aca=()=>{const h=location.hash,n=enc.querySelector('.marca').hash?'inicio':enc.querySelector('[data-tienda]').getAttribute('href')[0]==='#'?'productos':h.startsWith('#cotizar')?'cotizar':h==='#estudio'?'estudio':'proyectos';enc.querySelectorAll('[data-n]').forEach(e=>e.dataset.n===n?e.setAttribute('aria-current',e.tagName==='BUTTON'?'true':'page'):e.removeAttribute('aria-current'))};aca();addEventListener('hashchange',aca);
/* Con Tab, del botón Productos se pasa al panel y, al terminarlo, se sigue por el menú */
enc.addEventListener('keydown',e=>{if(e.key!=='Tab'||pan.hidden)return;const b=bs[0];if(!b.offsetParent)return;const L=[...pan.querySelectorAll('a')].filter(x=>x.offsetParent),f=document.activeElement,ir=x=>{e.preventDefault();x.focus()};
if(!e.shiftKey&&f===b)ir(L[0]);else if(!e.shiftKey&&f===L.at(-1))ir(b.nextElementSibling);else if(e.shiftKey&&f===L[0])ir(b);else if(e.shiftKey&&f===b.nextElementSibling)ir(L.at(-1))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden){pon(false);bs.find(b=>b.offsetParent)?.focus()}});
document.addEventListener('click',e=>{if(!enc.contains(e.target)||e.target.closest('.panel a'))pon(false)});
enc.addEventListener('focusout',e=>{if(e.relatedTarget&&!enc.contains(e.relatedTarget))pon(false)})}

/* Pausar o activar las animaciones de todo el sitio */
{const B=document.querySelectorAll('[data-calma]');B.forEach(b=>{b.textContent=self.Calma?.si?'Activar animaciones':'Pausar animaciones';b.addEventListener('click',()=>self.Calma?.cambia())})}
/* Buscador: nombre, línea, materiales y necesidad. Los datos salen de productos.json */
{const $=i=>document.getElementById(i),D=$('busca'),q=$('bq'),base=document.querySelector('[data-tienda]').href.split('#')[0],pl=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const ES={privacidad:'privacidad vecinos plantas jardin vertical',guardado:'guardar guardado orden','tapar-el-aire':'tapar aire acondicionado','comer-afuera':'comer afuera balcon'};let L;
const carga=()=>L??=Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>r.json()))).then(([a,F])=>a.productos.map(p=>({p,f:F[p.id].fotos[0].src,t:pl([p.nombre,p.linea,p.material,...p.soluciones.map(s=>ES[s]),p.antes?'oferta promo nuevo descuento':'',...p.variantes.flatMap(v=>Object.values(v.opciones))].join(' '))})));
const pesos=v=>'$'+v.toLocaleString('es-AR');
const ve=()=>carga().then(T=>{const w=pl(q.value).split(/\s+/).filter(Boolean),r=T.filter(x=>w.every(y=>x.t.includes(y)||y.length>4&&x.t.includes(y.replace(/e?s$/,''))));$('bn').textContent=!w.length?'Todos los productos':r.length?r.length+(r.length===1?' producto':' productos'):'No encontramos nada con eso. Probá con otra palabra, o pedilo a medida.';
  $('bl').innerHTML=r.map(({p,f},n)=>{const m=Math.min(...p.variantes.map(v=>v.precio)),d=new Set(p.variantes.map(v=>v.precio)).size>1;return`<li style="--n:${n}"><a href="${base}#${p.id}"><img src="${f}" alt="" loading="lazy"><span><b>${p.nombre}</b>${p.variantes.length?(d?'desde ':'')+pesos(m)+(p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes)}</s>`:''):'A cotizar'}</span></a></li>`}).join('')}).catch(()=>{L=null;$('bn').textContent='No pudimos cargar los productos. Probá de nuevo.'});
$('lupa').addEventListener('click',()=>{D.showModal();q.focus();ve();self.Suave?.stop()});D.addEventListener('close',()=>self.Suave?.start());q.addEventListener('input',ve);$('ideas').addEventListener('click',e=>{const b=e.target.closest('button');if(b){q.value=b.textContent;ve()}});
q.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();D.close();return}if(e.key==='Enter'){e.preventDefault();if(q.value.trim())D.querySelector('li a')?.click()}});
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('li a'))D.close()})}

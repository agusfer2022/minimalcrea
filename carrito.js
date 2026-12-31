/* Carrito: guarda qué se eligió y la cantidad. Los precios salen siempre de productos.json. No cobra: arma el pedido y lo manda por WhatsApp.
   En Tiendanube, el botón final pasa a ser el pago real */
self.Carro=(()=>{
const b=document.getElementById('carr');if(!b)return;
const base=document.querySelector('[data-tienda]').href.split('#')[0],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',CLAVE='carro';
let C=[],P,F,quitado=null;
const lee=()=>{try{const v=JSON.parse(localStorage.getItem(CLAVE));C=Array.isArray(v)?v.filter(x=>x&&typeof x.id==='string'&&x.n>0).map(x=>({id:x.id,op:x.op||{},det:x.det||'',n:Math.min(20,Math.floor(x.n))})):[]}catch{C=[]}};
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(C))}catch{}globo()};
const cuantos=()=>C.reduce((a,x)=>a+x.n,0),dice=n=>n===1?'1 producto':n+' productos';
const globo=()=>{const n=cuantos();let g=b.querySelector('i');if(!g){g=document.createElement('i');b.append(g)}g.textContent=n||'';g.hidden=!n;b.setAttribute('aria-label',n?`Carrito, ${dice(n)}`:'Carrito, vacío')};
const mismo=(x,y)=>x.id===y.id&&x.det===y.det&&JSON.stringify(Object.entries(x.op).sort())===JSON.stringify(Object.entries(y.op).sort());
let carga;const datos=()=>carga??=Promise.all(['productos.json','fichas.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,f])=>{P=a.productos;F=f}).catch(e=>{carga=null;throw e});
const prod=x=>P.find(p=>p.id===x.id),varia=x=>prod(x)?.variantes.find(v=>Object.entries(v.opciones).every(([k,w])=>x.op[k]===w));
const foto=x=>(F[x.id].fotos.find(f=>f.si&&Object.entries(f.si).every(([k,v])=>x.op[k]===v))||F[x.id].fotos[0]).src;
const nombra=x=>[...Object.values(x.op),x.det].filter(Boolean).join(', ');

const D=document.createElement('dialog');D.className='carro';D.setAttribute('aria-labelledby','ct');document.body.append(D);
D.innerHTML=`<div class="ch"><h2 id="ct" tabindex="-1">Tu carrito</h2><button class="cerrar" type="button" aria-label="Cerrar carrito">${X}</button></div><div class="cb" id="cb"></div><p class="oculto" id="cs" role="status"></p><div class="cp" id="cp"></div>`;
const $=i=>D.querySelector('#'+i),avisa=t=>{$('cs').textContent='';setTimeout(()=>$('cs').textContent=t,60)};
const pedido=(T,total)=>'Hola, quiero hacer este pedido:\n'+T.map(({x,p,v})=>`• ${x.n} × ${p.nombre}${nombra(x)?` (${nombra(x)})`:''}: ${pesos(v.precio*x.n)}`).join('\n')+`\nTotal: ${pesos(total)}${T.every(t=>F[t.p.id].instala)?'':', sin envío'}.\n¿Cómo seguimos con el pago y la entrega?`;
const pinta=()=>{
  C=C.filter(x=>varia(x));guarda();
  const T=C.map(x=>({x,p:prod(x),v:varia(x)})),total=T.reduce((a,t)=>a+t.v.precio*t.x.n,0),ahorro=T.reduce((a,t)=>a+(t.p.antes?Math.max(0,t.p.antes-t.v.precio)*t.x.n:0),0);
  const des=quitado?`<div class="cd"><span>Quitaste ${esc(prod(quitado.x).nombre)}</span><button type="button" data-a="deshacer">Deshacer</button></div>`:'';
  if(!T.length){$('cb').innerHTML=des+`<div class="cv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h3l2.500 11h11L21 7H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/></svg><h3>Todavía está vacío</h3><p>Elegí un mueble y lo vas a ver acá.</p><a class="boton" href="${base}#tienda">Ver productos</a><a class="boton segundo" href="${base}#ofertas">Ver ofertas</a></div>`;$('cp').innerHTML='';$('cp').hidden=true;return}
  const ya=new Set(C.map(x=>x.id)),mas=[...new Set(C.flatMap(x=>F[x.id].combina))].filter(i=>!ya.has(i)&&P.find(p=>p.id===i)?.variantes.length).slice(0,2).map(i=>P.find(p=>p.id===i));
  $('cb').innerHTML=des+`<ul class="cl">${T.map(({x,p,v},i)=>`<li><a class="cf" href="${base}#${p.id}" tabindex="-1" aria-hidden="true"><img src="${foto(x)}" alt=""></a><div><a class="cn" href="${base}#${p.id}">${esc(p.nombre)}</a>${nombra(x)?`<p>${esc(nombra(x))}</p>`:''}${F[p.id].instala?`<p class="ci">${esc(F[p.id].instala)}</p>`:''}<div class="cq"><div class="can" role="group" aria-label="Cantidad de ${esc(p.nombre)}"><button type="button" data-a="menos" data-i="${i}" aria-label="Uno menos"${x.n<2?' disabled':''}>−</button><b>${x.n}</b><button type="button" data-a="mas" data-i="${i}" aria-label="Uno más"${x.n>19?' disabled':''}>+</button></div><button class="cx" type="button" data-a="quita" data-i="${i}" aria-label="Quitar ${esc(p.nombre)}">Quitar</button></div></div><strong>${pesos(v.precio*x.n)}${p.antes?` <s><span class="oculto">antes </span>${pesos(p.antes*x.n)}</s>`:''}</strong></li>`).join('')}</ul>${Envio.html({instala:T.every(t=>F[t.p.id].instala)?F[T[0].p.id].instala:''})}${mas.length?`<div class="cm"><h3>Va bien con</h3>${mas.map(p=>{const L=p.variantes.map(v=>v.precio),m=Math.min(...L);return`<a href="${base}#${p.id}"><img src="${F[p.id].fotos[0].src}" alt="" loading="lazy"><span><b>${esc(p.nombre)}</b>${new Set(L).size>1?'desde ':''}${pesos(m)}</span></a>`}).join('')}</div>`:''}`;
  $('cp').hidden=false;$('cp').innerHTML=`<dl>${ahorro?`<div class="ah"><dt>Ahorrás</dt><dd>${pesos(ahorro)}</dd></div>`:''}<div><dt>Envío</dt><dd>${T.every(t=>F[t.p.id].instala)?'Gratis en CABA':'Lo coordinamos'}</dd></div><div class="to"><dt>Total</dt><dd>${pesos(total)}</dd></div></dl><p>3 cuotas sin interés de ${pesos(total/3)}</p><a class="boton" target="_blank" rel="noopener" href="https://wa.me/541158580495?text=${encodeURIComponent(pedido(T,total))}">Enviar pedido por WhatsApp</a><small>Se abre el chat con el pedido escrito. Ahí coordinamos la entrega y el pago.</small>`};
const abre=()=>{if(!D.open){D.showModal();$('ct').focus({preventScroll:true});document.documentElement.classList.add('trabada');self.Suave?.stop()}
  return datos().then(pinta).catch(()=>{$('cb').innerHTML='<div class="cv"><h3>No pudimos cargar tu carrito</h3><p>Lo que elegiste sigue guardado. Probá de nuevo.</p><button class="boton" type="button" data-a="otra">Probar de nuevo</button></div>';$('cp').hidden=true})};
D.addEventListener('close',()=>{quitado=null;document.documentElement.classList.remove('trabada');self.Suave?.start()});
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('.cerrar')||e.target.closest('a:not([target])')){D.close();return}
  const k=e.target.closest('[data-a]');if(!k)return;const a=k.dataset.a,i=+k.dataset.i,x=C[i];
  if(a==='otra')return void abre();
  if(a==='deshacer'){C.splice(quitado.i,0,quitado.x);quitado=null;pinta();avisa('Volvió al carrito.');$('ct').focus();return}
  if(a==='quita'){quitado={x,i};C.splice(i,1);pinta();avisa('Quitado. '+(C.length?`Quedan ${dice(cuantos())}.`:'El carrito está vacío.'));D.querySelector('[data-a=deshacer]').focus();return}
  x.n+=a==='mas'?1:-1;quitado=null;pinta();avisa(`${prod(x).nombre}: ${x.n}. Total ${$('cp').querySelector('.to dd').textContent}.`);const m=D.querySelector(`[data-a=${a}][data-i="${i}"]`);(m.disabled?D.querySelector(`[data-a=${a==='mas'?'menos':'mas'}][data-i="${i}"]`):m).focus()});
b.addEventListener('click',abre);
const suma=({id,op={},det=''})=>{lee();const n={id,op:{...op},det,n:1},y=C.find(x=>mismo(x,n));y?y.n=Math.min(20,y.n+1):C.push(n);guarda();quitado=null;b.classList.remove('late');void b.offsetWidth;b.classList.add('late');const i=C.findIndex(x=>mismo(x,n));return datos().then(()=>{pinta();Agregado(D.querySelectorAll('.cl li')[i],abre)}).catch(abre)};
/* Agregar directo desde una oferta, con el color elegido */
document.addEventListener('click',e=>{const m=e.target.closest('[data-mas]');if(m)suma({id:m.dataset.mas,op:{color:m.closest('.of').classList.contains('bl')?'Blanco':'Negro'}})});
addEventListener('storage',e=>{if(e.key===CLAVE){lee();globo();if(D.open)abre()}});addEventListener('pageshow',e=>{if(e.persisted){lee();globo()}});
lee();globo();return{suma,abre}})();

{
if(self.Videos)document.getElementById('vi').innerHTML=Videos('proyectos');self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: abre el dibujo y la foto a la vez */
$('abrir').addEventListener('click',e=>{const o=$('port').classList.toggle('op');e.target.textContent=o?'Cerrar el mueble':'Abrir el mueble';e.target.setAttribute('aria-pressed',o)});
/* Divisor a escala */
const pinta=()=>{$('oa').textContent=$('ra').value+' cm';$('z').innerHTML=dibujo({tipo:'divisor',ancho:+$('ra').value,alto:240,nombre:'Divisor'},{persona:true,cotas:true,lienzo:180})};
$('ra').addEventListener('input',pinta);pinta();
/* Puerta cerrada y abierta */
$('cr').addEventListener('input',e=>{const v=+e.target.value;$('c').style.setProperty('--p',v+'%');e.target.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')});
/* Productos: siempre desde productos.json */
const VER=['barra-minimal','banqueta-minimal','set-barra-y-banquetas','mesa-plegable','silla-nn','mesa-ratona'];
const medida=p=>{const m=p.medidasCm,l=[...new Set(p.variantes.map(v=>v.opciones.largo).filter(Boolean))];
  if(l.length)return(p.id.startsWith('set')?'Barra de ':'')+l.join(' o ');
  if(m?.ancho&&m.profundidad)return`${m.ancho} × ${m.profundidad} × ${m.alto} cm`;
  if(m?.alto)return m.alto+' cm de alto';return null};
fetch('productos.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(({productos})=>{
  $('prods').innerHTML=VER.map(id=>{const p=productos.find(x=>x.id===id),pr=p.variantes.map(v=>v.precio),min=Math.min(...pr),v=p.variantes.find(x=>x.precio===min),md=medida(p),d=p.dibujo;
    return`<a class="tarjeta" href="tienda.html#${id}"><div class="foto"><img src="img/${id}-960.webp" srcset="img/${id}-480.webp 480w, img/${id}-960.webp 960w" sizes="(max-width:860px) 50vw, 33vw" alt="${p.nombre}" loading="lazy">${d?`<div class="plano">${dibujo({...d,nombre:p.nombre},{lienzo:110})}</div>`:''}</div><div class="tx"><b>${p.nombre}</b><span class="medida">${md||'<span class="falta">Faltan medidas</span>'}</span><span class="precio">${new Set(pr).size>1?'desde ':''}${pesos(min)}</span><span class="cuotas">3 cuotas sin interés de ${pesos(min/3)}</span></div></a>`}).join('');self.Mov?.fotos();self.Esc?.tarjetas($('prods'));
}).catch(()=>{$('prods').innerHTML='<p>No pudimos cargar los productos. <a href="https://minimalcrea.mitiendanube.com/productos/">Verlos en la tienda</a></p>'});
self.Esc?.();
}

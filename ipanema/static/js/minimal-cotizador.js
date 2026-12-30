/* Cotizador: cinco preguntas y un mensaje de WhatsApp ya escrito. No guarda nada en ningún servidor.
   Un proyecto puede completar parte del camino con el enlace: /cotizar/?obra=Un%20lavadero%20que%20no%20se%20ve&quiere=guardado
   quiere admite varios, separados por coma: privacidad, guardado, aire, comer, otro. */
document.querySelectorAll('[data-mc=cotizador]:not([data-listo])').forEach(caja=>{
caja.dataset.listo='';
const solo=caja.dataset.solo.trim().toLowerCase();if(solo&&!decodeURIComponent(location.pathname).toLowerCase().includes(solo)){caja.hidden=true;return}
if(!self.mcDibujo)return;
const {TIPOS,PERSONA}=mcDibujo,U=q=>caja.querySelector(q),H=document.querySelector('h1')?'h2':'h1',titulo=document.title;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),wa=t=>'https://wa.me/'+caja.dataset.tel.replace(/\D/g,'')+'?text='+encodeURIComponent(t);
const ESP=['Balcón','Terraza','Patio','Otro'],QUI={privacidad:'Que no me vean',guardado:'Dónde guardar',aire:'Tapar el aire',comer:'Comer afuera',otro:'Otra cosa'};
const cero=()=>({espacio:'',quiere:[],ancho:'',largo:'',techo:'',nose:false,zona:'',nombre:'',obra:''});let r=cero();
try{const g=JSON.parse(sessionStorage.getItem('mc-cotizador')||'{}');for(const k in r)if(typeof g[k]===typeof r[k]&&Array.isArray(g[k])===Array.isArray(r[k]))r[k]=g[k];r.quiere=r.quiere.filter(q=>q in QUI)}catch{}
const guarda=()=>{try{sessionStorage.setItem('mc-cotizador',JSON.stringify(r))}catch{}};
const url=new URLSearchParams(location.search),obra=(url.get('obra')||'').replace(/\s+/g,' ').trim().slice(0,80);
if(obra&&obra!==r.obra){r.obra=obra;r.quiere=[...new Set([...r.quiere,...(url.get('quiere')||'').split(',').filter(q=>Object.hasOwn(QUI,q))])];r.espacio||='Balcón';guarda()}
/* Boceto: suma una pieza por cada cosa que la persona quiere resolver */
const boceto=(nuevo='')=>{const pz=[],suma=(k,...a)=>{if(r.quiere.includes(k))pz.push([...a,k])};suma('privacidad',90,240,TIPOS.divisor(90,240));suma('guardado',80,190,TIPOS.guardado(80,190));suma('aire',95,70,TIPOS.baulera(95,70));suma('comer',100,108,`<g transform="translate(0 8)">${TIPOS.set(100,100)}</g>`);
  let x=70;const g=pz.map(([w,h,s,k])=>{const t=`<g transform="translate(${x} ${270-h})"><g${k===nuevo?' class="mc-nueva"':''}>${s}</g></g>`;x+=w+16;return t}).join(''),W=Math.max(420,x+10),a=!r.nose&&+r.ancho;
  return`<svg viewBox="0 0 ${W} 270" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Boceto con una persona de 1,70 m${pz.length?' y '+pz.length+(pz.length===1?' mueble':' muebles'):''}"><g transform="translate(8 100)">${PERSONA}</g>${g}${a?`<path class="cota" d="M8 18h${W-16}M8 11v14M${W-8} 11v14"/><rect x="${W/2-58}" y="2" width="116" height="32" fill="#ecebe7"/><text x="${W/2}" y="26" text-anchor="middle">${a} cm</text>`:''}</svg>`};
const medidas=()=>r.nose?'no las sé todavía':[r.ancho&&r.ancho+' cm de ancho',r.largo&&r.largo+' cm de largo',r.techo&&'techo a '+r.techo+' cm'].filter(Boolean).join(', ');
const mensaje=()=>[`Hola, soy ${r.nombre.trim()}. Quiero cotizar ${{Balcón:'mi balcón',Terraza:'mi terraza',Patio:'mi patio'}[r.espacio]||'un espacio'}.`,`Necesito: ${r.quiere.map(q=>QUI[q].toLowerCase()).join(', ')}.`,`Medidas: ${medidas()}.`,`Zona: ${r.zona.trim()}.`,r.obra&&`Vi este proyecto: ${r.obra}.`,'Ahora te mando las fotos.'].filter(Boolean).join('\n');
const campo=(k,t,x)=>`<label class="mc-campo"><span>${t}</span><input data-k="${k}" ${x} value="${esc(r[k])}"></label>`,num=(k,t)=>campo(k,t,'inputmode="numeric" maxlength="4"'+(r.nose?' disabled':''));
const PASOS=[
 {t:'¿Qué espacio es?',h:()=>`<fieldset class="mc-gra" aria-labelledby="mc-ti">${ESP.map(v=>`<label><input type="radio" name="espacio" value="${v}"${r.espacio===v?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`,v:()=>r.espacio?'':'Elegí uno para seguir.'},
 {t:'¿Qué querés resolver?',a:'Podés elegir más de una.',h:()=>`<fieldset class="mc-gra" aria-labelledby="mc-ti">${Object.entries(QUI).map(([k,v])=>`<label><input type="checkbox" name="quiere" value="${k}"${r.quiere.includes(k)?' checked':''}><span>${v}</span></label>`).join('')}</fieldset>`,v:()=>r.quiere.length?'':'Elegí al menos una.'},
 {t:'¿Cuánto mide?',a:'Más o menos está bien. En centímetros.',h:()=>`<div class="mc-tres">${num('ancho','Ancho')}${num('largo','Largo')}${num('techo','Techo')}</div><label class="mc-tilde"><input type="checkbox" data-nose${r.nose?' checked':''}>No sé las medidas</label>`,v:()=>r.nose||+r.ancho||+r.largo||+r.techo?'':'Poné al menos una medida o marcá que no las sabés.'},
 {t:'¿Dónde queda?',a:'Para saber si llegamos y cuánto sale el envío.',h:()=>campo('zona','Barrio o localidad','autocomplete="address-level2" maxlength="60"'),v:()=>r.zona.trim()?'':'Escribí tu barrio o localidad.'},
 {t:'¿Cómo te llamás?',h:()=>campo('nombre','Nombre','autocomplete="given-name" maxlength="40"'),v:()=>r.nombre.trim()?'':'Escribí tu nombre.'}];
const lado=()=>`<div class="mc-esc"><p>${r.obra?`Partimos de “${esc(r.obra)}”.`:'Tu balcón se va armando acá. Es un boceto, no la propuesta.'}</p>${boceto()}</div>`;
const cabeza=(w,n,t)=>`<div class="mc-av" style="--w:${w}"><i></i></div><p class="mc-n">${n}</p><${H} class="mc-cot-t" id="mc-ti" tabindex="-1">${t}</${H}>`;
const paso=n=>{const p=PASOS[n-1];
  caja.innerHTML=`<div class="mc-cot"><form novalidate>${cabeza(n/PASOS.length,`${n} de ${PASOS.length}`,p.t)}${p.a?`<p class="mc-ay">${p.a}</p>`:''}${p.h()}<p class="mc-aviso" role="alert" hidden></p><div class="mc-nav">${n>1?`<a class="mc-boton mc-segundo" href="#cotizar-${n-1}">Volver</a>`:''}<button class="mc-boton" type="submit">${n===PASOS.length?'Ver mi mensaje':'Seguir'}</button></div></form>${lado()}</div>`;
  const f=U('form'),avi=U('.mc-aviso');
  f.addEventListener('input',x=>{const t=x.target,k=t.dataset.k;
    if(k){if(['ancho','largo','techo'].includes(k))t.value=t.value.replace(/\D/g,'');r[k]=t.value}
    else if(t.name==='espacio')r.espacio=t.value;else if(t.name==='quiere')r.quiere=[...f.querySelectorAll('[name=quiere]:checked')].map(i=>i.value);
    else if('nose' in t.dataset){r.nose=t.checked;f.querySelectorAll('.mc-tres input').forEach(i=>i.disabled=r.nose)}
    guarda();avi.hidden=true;U('.mc-esc svg').outerHTML=boceto(t.name==='quiere'&&t.checked?t.value:'')});
  f.addEventListener('submit',x=>{x.preventDefault();const m=p.v();if(m){avi.textContent=m;avi.hidden=false;(f.querySelector('input:checked')||f.querySelector('input')).focus();return}location.hash='cotizar-'+(n+1)})};
const resumen=()=>{const m=mensaje(),re=caja.dataset.responde.trim();
  caja.innerHTML=`<div class="mc-cot"><div class="mc-fin">${cabeza(1,'Listo, '+esc(r.nombre.trim()),'Así le llega a Mau')}<p class="mc-men">${esc(m)}</p><a class="mc-boton mc-env" href="${esc(wa(m))}">Abrir WhatsApp</a><p class="mc-sig"><b style="font-weight:600">En el chat, tocá enviar y sumá dos fotos.</b> ${esc(re)}</p><button class="mc-txt-b" type="button" data-copia>Copiar el mensaje</button><${H==='h1'?'h2':'h3'} class="mc-sub">¿Algo para corregir?</${H==='h1'?'h2':'h3'}><ul class="mc-rs">${[r.espacio,r.quiere.map(q=>QUI[q]).join(', '),medidas(),r.zona,r.nombre].map((t,i)=>`<li><span>${esc(t)}</span><a href="#cotizar-${i+1}" aria-label="Cambiar: ${esc(PASOS[i].t)}">Cambiar</a></li>`).join('')}</ul><button class="mc-txt-b" type="button" data-cero>Empezar de nuevo</button></div>${lado()}</div>`;
  const c=U('[data-copia]');c.onclick=async()=>{try{await navigator.clipboard.writeText(m);c.textContent='Copiado'}catch{getSelection().selectAllChildren(U('.mc-men'));c.textContent='Ya está seleccionado, copialo'}};
  U('[data-cero]').onclick=()=>{r=cero();r.obra=obra;guarda();location.hash='cotizar-1'}};
/* No se puede saltear un paso: vuelve al primero que falte */
const ruta=foco=>{const h=location.hash.match(/^#cotizar(?:-(\d))?$/);if(foco&&location.hash&&!h)return;const n=Math.max(1,Math.min(6,+h?.[1]||1)),falta=PASOS.findIndex(p=>p.v())+1;
  if(falta&&n>falta){location.replace('#cotizar-'+falta);if(foco)return}
  const v=falta&&n>falta?falta:n;v>5?resumen():paso(v);if(foco){document.title=U('.mc-cot-t').textContent+' '+titulo;caja.scrollIntoView({block:'start',behavior:'instant'});U('.mc-cot-t').focus({preventScroll:true})}};
addEventListener('hashchange',()=>ruta(true));ruta(false);
});

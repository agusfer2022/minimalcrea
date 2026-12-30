/* Abre y cierra el panel del menú: clic, Escape, clic afuera y salida con teclado */
{const enc=document.querySelector('.enc'),pan=enc.querySelector('.panel'),bs=[...enc.querySelectorAll('[aria-controls=panel]')];
const H=document.documentElement,pon=v=>{if(v===!pan.hidden)return;if(v)enc.style.setProperty('--pt',(innerWidth<861?72:Math.round(enc.getBoundingClientRect().bottom))+'px');pan.hidden=!v;H.classList.toggle('menu',v);v&&innerWidth<861?self.Suave?.stop():self.Suave?.start();bs.forEach(b=>b.setAttribute('aria-expanded',v));enc.querySelector('.abre').setAttribute('aria-label',v?'Cerrar menú':'Menú')};
bs.forEach(b=>b.addEventListener('click',()=>pon(pan.hidden)));
/* Marca en el menú dónde está la persona */
const aca=()=>{const h=location.hash,n=enc.querySelector('.marca').hash?'inicio':enc.querySelector('[data-tienda]').getAttribute('href')[0]==='#'?'productos':h.startsWith('#cotizar')?'cotizar':h==='#estudio'?'estudio':'proyectos';enc.querySelectorAll('[data-n]').forEach(e=>e.dataset.n===n?e.setAttribute('aria-current',e.tagName==='BUTTON'?'true':'page'):e.removeAttribute('aria-current'))};aca();addEventListener('hashchange',aca);
/* Con Tab, del botón Productos se pasa al panel y, al terminarlo, se sigue por el menú */
enc.addEventListener('keydown',e=>{if(e.key!=='Tab'||pan.hidden)return;const b=bs[0];if(!b.offsetParent)return;const L=[...pan.querySelectorAll('a')].filter(x=>x.offsetParent),f=document.activeElement,ir=x=>{e.preventDefault();x.focus()};
if(!e.shiftKey&&f===b)ir(L[0]);else if(!e.shiftKey&&f===L.at(-1))ir(b.nextElementSibling);else if(e.shiftKey&&f===L[0])ir(b);else if(e.shiftKey&&f===b.nextElementSibling)ir(L.at(-1))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden){pon(false);bs.find(b=>b.offsetParent)?.focus()}});
document.addEventListener('click',e=>{if(!enc.contains(e.target)||e.target.closest('.panel a'))pon(false)});
/* Bajar la página cierra el panel en la computadora. Nada queda trabado al volver con el botón del navegador o al girar el teléfono */
addEventListener('scroll',()=>{if(!pan.hidden&&innerWidth>860)pon(false)},{passive:true});
addEventListener('resize',()=>{if(!pan.hidden&&innerWidth>860&&H.scrollWidth)pon(false)});
addEventListener('pageshow',e=>{if(!e.persisted)return;pon(false);document.querySelectorAll('dialog[open]').forEach(d=>d.close());H.classList.remove('trabada');self.Suave?.start()});
enc.addEventListener('focusout',e=>{if(e.relatedTarget&&!enc.contains(e.relatedTarget))pon(false)})}

/* Pausar o activar las animaciones de todo el sitio */
{const B=document.querySelectorAll('[data-calma]');B.forEach(b=>{b.textContent=self.Calma?.si?'Activar animaciones':'Pausar animaciones';b.addEventListener('click',()=>self.Calma?.cambia())})}

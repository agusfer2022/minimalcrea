/* Abre y cierra el panel del menú: clic, Escape, clic afuera y salida con teclado */
{const enc=document.querySelector('.enc'),pan=enc.querySelector('.panel'),bs=[...enc.querySelectorAll('[aria-controls=panel]')];
const pon=v=>{pan.hidden=!v;bs.forEach(b=>b.setAttribute('aria-expanded',v));const m=enc.querySelector('.abre');m.textContent=v?'Cerrar':'Menú'};
bs.forEach(b=>b.addEventListener('click',()=>pon(pan.hidden)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden){pon(false);bs.find(b=>b.offsetParent)?.focus()}});
document.addEventListener('click',e=>{if(!enc.contains(e.target)||e.target.closest('.panel a'))pon(false)});
enc.addEventListener('focusout',e=>{if(e.relatedTarget&&!enc.contains(e.relatedTarget))pon(false)})}

/* Calculador de envío y medios de pago. Van juntos porque son las dos dudas antes de comprar.
   Logos originales, los mismos archivos que muestra la tienda. Cada marca es de su dueño */
(()=>{
const LOGO={"Visa": "img/pago-visa.webp", "Visa Débito": "img/pago-visadebit.webp", "Mastercard": "img/pago-mastercard.webp", "Maestro": "img/pago-maestro.webp", "American Express": "img/pago-amex.webp", "Cabal": "img/pago-cabal.webp", "Naranja X": "img/pago-tarjeta-naranja.webp", "Mercado Pago": "img/pago-mercadopago.webp", "Pago Fácil": "img/pago-pagofacil.webp", "Rapipago": "img/pago-rapipago.webp"},esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MEDIOS='Visa | Visa Débito | Mastercard | Maestro | American Express | Cabal | Naranja X | Mercado Pago | Pago Fácil | Rapipago | Transferencia';
const fila=l=>`<ul class="medios" aria-label="Medios de pago">${(l||MEDIOS).split('|').map(x=>x.trim()).filter(Boolean).map(x=>`<li${LOGO[x]?' class="lg"':''}>${LOGO[x]?`<img src="${LOGO[x]}" alt="${esc(x)}" width="58" height="36" loading="lazy">`:esc(x)}</li>`).join('')}</ul>`;
self.Pagos=(t,l)=>`<div class="pagos">${t?`<p>${esc(t)}</p>`:''}${fila(l)}</div>`;
document.querySelectorAll('[data-pagos-aca]').forEach(e=>e.innerHTML=Pagos());

const guardado=()=>{try{return localStorage.getItem('cp')||''}catch{return''}},guarda=v=>{try{localStorage.setItem('cp',v)}catch{}};let n=0;
/* CP de la ciudad de Buenos Aires: del 1000 al 1499 */
const caba=cp=>+cp>=1000&&+cp<1500;
/* Devuelve [{n:nombre,f:cuándo llega,c:costo}], o un texto si no hay nada para calcular. El prototipo no está conectado a la tienda: dice lo que está publicado y no inventa precios */
const pide=async(cp,d)=>caba(cp)&&d.instala?[{n:d.instala,c:'Gratis'}]:`Este es un prototipo. En la tienda vas a ver acá el precio y la fecha de llegada al ${cp}.`;
const html=(d={})=>{const i='cp'+ ++n;return`<form class="envio" novalidate data-v="" data-instala="${esc(d.instala||'')}" data-nombre="${esc(d.nombre||'')}"><label for="${i}">Calculá tu envío</label><div class="en-c"><input id="${i}" name="cp" inputmode="numeric" autocomplete="postal-code" maxlength="8" placeholder="Código postal" value="${esc(guardado())}" aria-describedby="${i}r"><button class="boton segundo">Calcular</button></div><div class="en-r" id="${i}r" role="status"></div></form>`};
document.addEventListener('submit',async e=>{const f=e.target.closest?.('form.envio');if(!f)return;e.preventDefault();const q=f.elements.cp,r=f.querySelector('.en-r'),b=f.querySelector('button'),cp=q.value.replace(/\D/g,'');
  const mal=t=>{q.setAttribute('aria-invalid','true');r.innerHTML=`<p class="en-m">${t}</p>`;q.focus({preventScroll:true})};
  if(cp.length!==4)return mal('Poné los 4 números de tu código postal.');q.removeAttribute('aria-invalid');if(b.dataset.espera)return;b.dataset.espera='1';b.textContent='Calculando';
  const wa=`<a href="https://wa.me/${self.Tienda?.num||'541158580495'}?text=${encodeURIComponent(`Hola, ¿cuánto sale el envío${f.dataset.nombre?' de '+f.dataset.nombre:''} al código postal ${cp}?`)}">Consultar por WhatsApp</a>`;
  try{const o=await pide(cp,f.dataset);if(o==='mal')mal('No encontramos ese código postal. ¿Está bien escrito?');else{guarda(cp);r.innerHTML=typeof o==='string'?`<p>${esc(o)} ${wa}</p>`:`<ul>${o.map(x=>`<li><span>${esc(x.n)}${x.f?`<small>${esc(x.f)}</small>`:''}</span><b>${esc(x.c)}</b></li>`).join('')}</ul>`}}
  catch{r.innerHTML=`<p>No pudimos calcularlo ahora. ${wa}</p>`}finally{delete b.dataset.espera;b.textContent='Calcular'}});
/* Si cambia lo elegido, el cálculo anterior ya no vale */
const variante=(f,v)=>{if(!f||f.dataset.v===v)return;f.dataset.v=v;f.querySelector('.en-r').innerHTML=''};
self.Envio={html,variante}})();

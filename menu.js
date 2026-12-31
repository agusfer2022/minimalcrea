/* Abre y cierra el panel del menú: clic, Escape, clic afuera y salida con teclado */
{const enc=document.querySelector('.enc'),pan=enc.querySelector('.panel'),bs=[...enc.querySelectorAll('[aria-controls=panel]')];
const H=document.documentElement,chico=()=>innerWidth<861,G=()=>self.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Una sola línea de tiempo: el panel baja como un toldo y adentro todo entra en cadena. Al cerrar, se recorre al revés y más rápido; si se toca en el medio, cambia de dirección sin saltos */
let ab=false,tl=null,ya0=0;
const fin=()=>{tl?.kill();tl=null;pan.hidden=true;pan.inert=false;H.classList.remove('menu');if(self.gsap)gsap.set([pan,...pan.querySelectorAll('.m,.ca,.cm,.cats')],{clearProps:'borderBottomColor,clipPath,transform,opacity,visibility,willChange'})};
const pon=(v,ya)=>{if(v===ab){if(!v&&ya&&tl)fin();return}ab=v;const m=chico();
  if(v&&pan.hidden){const r=enc.getBoundingClientRect();enc.style.setProperty('--at',Math.max(0,Math.round(r.top))+'px');enc.style.setProperty('--pt',Math.round(Math.max(0,r.top)+r.height)+'px')}
  if(v){ya0=scrollY;pan.hidden=false;H.classList.add('menu')}pan.inert=!v;enc.classList.toggle('osc',v);v&&m?self.Suave?.stop():self.Suave?.start();
  bs.forEach(b=>b.setAttribute('aria-expanded',v));enc.querySelector('.abre').setAttribute('aria-label',v?'Cerrar menú':'Menú');
  if(ya||!G()){if(!v)fin();return}
  if(v&&tl)return void tl.timeScale(1).play();
  if(!v)return tl&&tl.time()>0?void tl.timeScale(1.7).reverse():fin();
  const L=[...pan.querySelectorAll(m?'.m,.ca,.cm':'.ca')].filter(x=>x.offsetParent);
  tl=gsap.timeline({onReverseComplete:fin}).fromTo(pan,{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:m?.75:.6,ease:'power3.inOut'},0)
    .fromTo(L,{y:m?36:28,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:'power3.out',stagger:{each:.045}},m?.24:.18);
  if(m)tl.from(pan.querySelector('.cats'),{borderBottomColor:'transparent',duration:.4,ease:'none'},.6)};
/* Las fotos del menú se piden con la página ya cargada, así no aparecen de golpe al abrirlo */
addEventListener('load',()=>(self.requestIdleCallback||setTimeout)(()=>pan.querySelectorAll('img').forEach(x=>x.loading='eager')));
bs.forEach(b=>b.addEventListener('click',()=>pon(!ab)));
/* Marca en el menú dónde está la persona */
const aca=()=>{const h=location.hash,n=enc.querySelector('.marca').hash?'inicio':enc.querySelector('[data-tienda]').getAttribute('href')[0]==='#'?'productos':h.startsWith('#cotizar')?'cotizar':h==='#estudio'?'estudio':'proyectos';enc.querySelectorAll('[data-n]').forEach(e=>e.dataset.n===n?e.setAttribute('aria-current',e.tagName==='BUTTON'?'true':'page'):e.removeAttribute('aria-current'))};aca();addEventListener('hashchange',aca);
/* Con Tab, del botón Productos se pasa al panel y, al terminarlo, se sigue por el menú */
enc.addEventListener('keydown',e=>{if(e.key!=='Tab'||!ab)return;const b=bs[0];if(!b.offsetParent)return;const L=[...pan.querySelectorAll('a')].filter(x=>x.offsetParent),f=document.activeElement,ir=x=>{e.preventDefault();x.focus()};
if(!e.shiftKey&&f===b)ir(L[0]);else if(!e.shiftKey&&f===L.at(-1))ir(b.nextElementSibling);else if(e.shiftKey&&f===L[0])ir(b);else if(e.shiftKey&&f===b.nextElementSibling)ir(L.at(-1))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ab){pon(false);bs.find(b=>b.offsetParent)?.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(!enc.contains(e.target)||e.target.closest('.panel a'))pon(false)});
/* Bajar la página cierra el panel en la computadora. Nada queda trabado al volver con el botón del navegador o al girar el teléfono */
addEventListener('scroll',()=>{if(ab&&innerWidth>860&&Math.abs(scrollY-ya0)>120)pon(false)},{passive:true});
addEventListener('resize',()=>{if(ab&&innerWidth>860&&H.scrollWidth)pon(false,true)});
addEventListener('pageshow',e=>{if(!e.persisted)return;pon(false,true);document.querySelectorAll('dialog[open]').forEach(d=>d.close());H.classList.remove('trabada');self.Suave?.start()});
enc.addEventListener('focusout',e=>{if(e.relatedTarget&&!enc.contains(e.relatedTarget))pon(false)})}

/* El encabezado se achica apenas se empieza a bajar y vuelve a su alto al llegar arriba */
{const H=document.documentElement,av=document.querySelector('.aviso'),ve=()=>{if(H.classList.contains('menu')||H.classList.contains('trabada'))return;H.classList.toggle('angosto',scrollY>(av?.offsetHeight||0)+36)};addEventListener('scroll',ve,{passive:true});ve();
new MutationObserver(()=>ve()).observe(H,{attributeFilter:['class']})}

/* Pausar o activar las animaciones de todo el sitio */
{const B=document.querySelectorAll('[data-calma]');B.forEach(b=>{b.textContent=self.Calma?.si?'Activar animaciones':'Pausar animaciones';b.addEventListener('click',()=>self.Calma?.cambia())})}

/* La franja de arriba se cierra con la x y le deja su lugar a la foto */
{const x=document.getElementById('ax'),H=document.documentElement,c=()=>{H.classList.add('sinaviso');H.style.removeProperty('--aviso');self.ScrollTrigger?.refresh()};
x.addEventListener('click',()=>{try{sessionStorage.setItem('sinaviso','1')}catch{}document.querySelector('.enc .marca').focus({preventScroll:true});
if(self.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gsap.fromTo(H,{'--aviso':'40px'},{'--aviso':'0px',duration:.5,ease:'power3.inOut',onComplete:c});else c()})}

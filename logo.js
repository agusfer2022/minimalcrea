/* El logo se despliega como un biombo: sube cada tabla y se abre cada pliegue. Usa el mismo archivo del logo, recortado en partes, sin redibujarlo.
   Corre al entrar, al abrir el menú, al pasar el mouse y cuando se llega al pie */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.marca .logo,.pf img').forEach(img=>{
  const c=document.createElement('span');c.className='desp';img.before(c);c.append(img);
  for(let i=0;i<6;i++){const s=document.createElement('span');s.className='dp d'+i;s.setAttribute('aria-hidden','true');s.style.backgroundImage=`url("${img.src}")`;c.append(s)}
  let t;const va=()=>{if(c.classList.contains('va'))return;c.classList.add('va');clearTimeout(t);t=setTimeout(()=>c.classList.remove('va'),1500)};
  if(img.closest('.pf'))new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){va();o.disconnect()}},{threshold:.6}).observe(c);
  else{va();c.closest('.marca').addEventListener('pointerenter',e=>e.pointerType==='mouse'&&va());new MutationObserver(()=>document.documentElement.classList.contains('menu')&&innerWidth<861&&va()).observe(document.documentElement,{attributeFilter:['class']})}});

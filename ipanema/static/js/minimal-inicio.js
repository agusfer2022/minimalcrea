{
self.Mov?.listones();self.Mov?.fotos();
const $=i=>document.getElementById(i),pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
/* Portada: una foto por vez a todo el ancho, y la palabra acompaña. Sin controles. Se detiene fuera de pantalla, con el menú abierto o con "reducir movimiento" */
if($('port')){const H=$('port'),P=[...$('pans').children],W=[...$('rota').children],n=P.length,G=!matchMedia('(prefers-reduced-motion:reduce)').matches&&self.gsap;let k=0,ve=true,t;
const im=i=>[...P[i].querySelectorAll('img')].find(x=>x.offsetParent)||P[i].querySelector('img');
const va=()=>{const j=(k+1)%n,f=im(j);if(!f.complete||!f.naturalWidth){f.loading='eager';return}const a=k;k=j;P.forEach((p,i)=>p.style.zIndex=i===j?2:i===a?1:0);
  gsap.killTweensOf([P[j],f]);gsap.fromTo(P[j],{clipPath:'inset(0% 0% 0% 100%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'expo.inOut'});gsap.fromTo(f,{scale:1.22},{scale:1.1,duration:1.3,ease:'expo.inOut'});gsap.to(f,{scale:1,duration:5.500,delay:1.3,ease:'none'});
  gsap.to(W[a],{yPercent:-110,duration:.7,ease:'expo.in',onComplete:()=>W[a].classList.remove('on')});W[j].classList.add('on');gsap.fromTo(W[j],{yPercent:110},{yPercent:0,duration:.9,ease:'expo.out',delay:.6})};
const estado=()=>{clearInterval(t);if(G&&n>1&&ve&&!document.documentElement.classList.contains('mc-menu'))t=setInterval(()=>document.hidden||va(),5200)};
P[0].style.zIndex=1;if(G)gsap.fromTo(im(0),{scale:1.1},{scale:1,duration:6,ease:'none'});
new IntersectionObserver(e=>{ve=e[0].isIntersecting;estado()}).observe(H);{let m=false;new MutationObserver(()=>{const x=document.documentElement.classList.contains('mc-menu');if(x!==m){m=x;estado()}}).observe(document.documentElement,{attributeFilter:['class']})}estado()}
matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('mc-anima');
/* Ilustraciones: se arman al entrar y se pausan fuera de pantalla */
{const o=new IntersectionObserver(L=>L.forEach(x=>{x.target.classList.toggle('quieta',!x.isIntersecting);if(x.isIntersecting)x.target.classList.add('va')}),{threshold:.25});document.querySelectorAll('[data-iso]').forEach(e=>{e.innerHTML=Iso[e.dataset.iso]();o.observe(e)})}
/* Divisor a escala */
if($('ra')){const pinta=()=>{$('oa').textContent=$('ra').value+' cm';$('z').innerHTML=Iso.divisor(+$('ra').value)};$('ra').addEventListener('input',pinta);pinta()}
/* Puerta cerrada y abierta */
if($('cr')){$('cr').addEventListener('input',e=>{const v=+e.target.value,c=$('c');c.style.setProperty('--p',v+'%');c.classList.toggle('casi0',v<26);c.classList.toggle('casi1',v>74);e.target.setAttribute('aria-valuetext',v<15?'Cerrada':v>85?'Abierta':'A medio abrir')});
['pointerdown','pointerup','pointercancel'].forEach(n=>$('cr').addEventListener(n,()=>$('c').classList.toggle('agarra',n==='pointerdown')))}
addEventListener('hashchange',()=>{const d=$(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.querySelector('summary').focus({preventScroll:true})}});
self.Esc?.();
}

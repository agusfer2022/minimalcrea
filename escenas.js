/* Escenas con GSAP. Se llama una vez por página o ruta: Esc().
   Si GSAP no carga o la persona pidió menos movimiento, Esc no existe y todo se ve quieto y completo. */
if(self.gsap&&self.ScrollTrigger&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
gsap.registerPlugin(ScrollTrigger,...[self.SplitText,self.DrawSVGPlugin].filter(Boolean));
ScrollTrigger.config({ignoreMobileResize:true});gsap.defaults({ease:'power3.out',duration:.8});
self.Esc=(()=>{let ctx,ojos=[];
  const T=(q,r=document)=>[...r.querySelectorAll(q)],U=(q,r=document)=>r.querySelector(q);
  /* Entradas con IntersectionObserver: no se desacomodan cuando un filtro cambia el alto de la página */
  const entra=(els,hacer,m='0px 0px -12% 0px')=>{if(!els.length)return;const o=new IntersectionObserver(L=>{const v=L.filter(x=>x.isIntersecting).map(x=>x.target);if(!v.length)return;v.forEach(e=>o.unobserve(e));ctx.add(()=>hacer(v))},{rootMargin:m});els.forEach(e=>o.observe(e));ojos.push(o)};

  /* Título: cada renglón sube desde su línea de piso */
  const titulo=(e,delay=0)=>{if(!self.SplitText||!e.offsetParent)return gsap.set(e,{visibility:'visible'});gsap.set(e,{visibility:'visible'});
    let s=SplitText.create(e,{type:'lines',mask:'lines',linesClass:'ren'});return gsap.from(s.lines,{yPercent:112,duration:.95,ease:'power4.out',stagger:.09,delay,onComplete:()=>s.revert()})};
  const cuenta=(t,tl,en)=>{const m=t.textContent.match(/^(\d+) cm$/);if(!m)return;const o={v:0};tl.to(o,{v:+m[1],duration:.9,ease:'power2.out',onUpdate:()=>t.textContent=Math.round(o.v)+' cm'},en)};
  /* Dibujo: primero la persona, después el hierro, los listones de a uno y al final las cotas */
  const construye=(svg,{rapido=false}={})=>{const l=T('.linea,.ln',svg).filter(e=>!e.closest('#den')),h=T('.hierro,#hoja>rect:first-child',svg),w=T('.madera,#hoja>rect:not(:first-child)',svg),c=T('.cota,.co',svg),x=T('text',svg),den=U('#den',svg),tl=gsap.timeline();
    if(den)tl.set(den,{autoAlpha:0},0);
    if(l.length&&self.DrawSVGPlugin)tl.from(l,{drawSVG:0,duration:rapido?.6:1.2,ease:'power2.inOut'},0);
    if(h.length)tl.from(h,{scaleY:0,transformOrigin:'50% 100%',duration:.6,stagger:.04},rapido?0:.25);
    if(w.length)tl.from(w,{scaleY:0,transformOrigin:'50% 100%',duration:.55,stagger:{amount:rapido?.3:.55}},rapido?.1:.4);
    if(c.length&&self.DrawSVGPlugin)tl.from(c,{drawSVG:'50% 50%',duration:.7,ease:'power2.inOut'},rapido?.3:.8);
    x.forEach(t=>{tl.from(t,{opacity:0,duration:.3},rapido?.4:.9);cuenta(t,tl,rapido?.4:.9)});if(den)tl.set(den,{autoAlpha:1});return tl};
  const profundidad=els=>els.forEach(i=>{i.classList.add('par');gsap.fromTo(i,{scale:1.16,yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});

  /* Tarjetas: la foto se destapa desde el piso y el plano se dibuja encima */
  const tarjetas=(els,delay=0)=>{if(!els.length)return;const f=els.map(e=>U('.foto',e)).filter(Boolean),im=els.flatMap(e=>T('.foto>img',e)),tx=els.flatMap(e=>T('.tx,:scope>b',e));gsap.set(els,{visibility:'visible'});
    gsap.fromTo(f,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.9,ease:'power4.out',stagger:.08,delay,clearProps:'clipPath'});
    gsap.from(im,{scale:1.25,duration:1.2,stagger:.08/Math.max(1,im.length/els.length),delay,clearProps:'transform'});gsap.from(tx,{y:22,opacity:0,duration:.6,stagger:.08,delay:delay+.25,clearProps:'all'});
    els.forEach((e,i)=>{const s=U('.plano svg',e);if(s)construye(s,{rapido:true}).delay(delay+.35+i*.08)})};

  /* ---------- Inicio ---------- */
  const inicio=()=>{const port=U('#port');if(!port)return;
    titulo(U('h1',port),.05);gsap.from(T('.txt>:not(h1)',port),{y:26,opacity:0,stagger:.08,delay:.45,clearProps:'all'});construye(U('.dib svg',port)).delay(.15);
    const ab=U('#abrir');let solo=true;ab.addEventListener('click',e=>{if(e.isTrusted)solo=false});const pon=v=>{if(solo&&(ab.getAttribute('aria-pressed')==='true')!==v)ab.click()};
    /* La portada muestra el mueble abierto apenas empezás a bajar */
    ScrollTrigger.create({trigger:port,start:'top top-=70',end:'max',onEnter:()=>pon(true),onLeaveBack:()=>pon(false)});
    /* Necesidades */
    const ti=T('.tira a');gsap.set(ti.map(a=>U('div',a)),{clipPath:'inset(100% 0% 0% 0%)'});
    entra(ti,v=>{gsap.to(v.map(a=>U('div',a)),{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power4.out',stagger:.1});gsap.from(v.flatMap(a=>T('b,small',a)),{y:20,opacity:0,stagger:.05,delay:.3,clearProps:'all'})});profundidad(T('.tira img'));
    /* El divisor crece hasta su medida, con el mismo control que usa la persona */
    const ra=U('#ra');let toco=false;['pointerdown','keydown'].forEach(n=>ra.addEventListener(n,()=>toco=true));
    const mide=v=>{const n=Math.round(v/5)*5;if(toco||+ra.value===n)return;ra.value=n;ra.dispatchEvent(new Event('input'))};mide(30);
    entra([U('#z')],()=>{const o={v:30};gsap.to(o,{v:120,duration:1.5,ease:'power2.inOut',onUpdate:()=>mide(o.v)})},'0px 0px -25% 0px');
    /* La puerta se abre con el scroll. Si la persona la mueve, manda ella */
    const c=U('#c'),cr=U('#cr'),sec=U('#obra');let mano=false;['pointerdown','keydown'].forEach(n=>cr.addEventListener(n,()=>mano=true));
    const abre=p=>{if(mano)return;cr.value=Math.round(p*100);c.style.setProperty('--p',p*100+'%');cr.setAttribute('aria-valuetext',p<.15?'Cerrada':p>.85?'Abierta':'A medio abrir')};abre(0);
    const mm=gsap.matchMedia();mm.add({fija:'(min-width:861px) and (min-height:560px)',libre:'(max-width:860px),(max-height:559px)'},k=>{const o={p:0};
      gsap.to(o,{p:1,ease:'none',onUpdate:()=>abre(o.p),scrollTrigger:k.conditions.fija?{trigger:sec,start:'top 88px',end:'+=110%',pin:true,scrub:.4,anticipatePin:1}:{trigger:c,start:'top 65%',end:'bottom 85%',scrub:.4}})});
    /* Los cuatro pasos */
    const L=T('.pasos li');entra(L,v=>v.forEach((li,i)=>{gsap.from(li,{yPercent:18,opacity:0,delay:i*.12,clearProps:'transform,opacity'});const tl=PASO[L.indexOf(li)]?.(U('.ilu',li));if(!tl)return;tl.delay(.35+i*.18);li.addEventListener('pointerenter',()=>{if(!tl.isActive())tl.restart()})}));
    /* Quién lo hace: la frase se enciende al leerla */
    const fr=U('.est h2');if(self.SplitText){const s=SplitText.create(fr,{type:'words'});gsap.fromTo(s.words,{opacity:.5},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:fr,start:'top 80%',end:'bottom 62%',scrub:.3}})}};
  /* Ilustraciones de los pasos */
  const D=(tl,e,o={},en)=>self.DrawSVGPlugin?tl.from(e,{drawSVG:0,duration:.7,ease:'power2.inOut',...o},en):tl;
  const PASO=[
    s=>{const tl=gsap.timeline();D(tl,T('.a',s),{stagger:.12});tl.from(T('.sol',s),{scale:0,transformOrigin:'50% 50%',ease:'back.out(2)',duration:.5},.5).from(T('.mira',s),{scale:1.5,opacity:0,transformOrigin:'50% 50%',duration:.45},.9).to(U('.ob',s),{scale:.6,transformOrigin:'50% 50%',duration:.1,yoyo:true,repeat:1},1.45).fromTo(U('.fl',s),{opacity:0},{opacity:1,duration:.07,yoyo:true,repeat:1,repeatDelay:.05},1.5).to(s,{rotation:-4,transformOrigin:'50% 100%',duration:.12,yoyo:true,repeat:1},1.5);return tl},
    s=>{const tl=gsap.timeline(),l=U('.lapiz',s);tl.from(U('.hoja',s),{scaleY:0,transformOrigin:'50% 0%',duration:.5});D(tl,U('.a',s),{duration:1.3},.4);tl.fromTo(l,{x:42,y:72,opacity:0},{opacity:1,duration:.1},.35).to(l,{keyframes:[{x:42,y:28},{x:78,y:28},{x:78,y:72},{x:42,y:72}],duration:1,ease:'power1.inOut'},.45);D(tl,T('.b',s),{stagger:.1,duration:.4},1.3);D(tl,U('.n',s),{duration:.5},1.6);tl.to(l,{x:82,y:20,duration:.5},1.6);return tl},
    s=>{const tl=gsap.timeline();D(tl,U('.a',s),{duration:.7});tl.from(T('.madera',s),{y:-34,opacity:0,rotation:i=>i%2?7:-7,transformOrigin:'50% 50%',duration:.5,ease:'bounce.out',stagger:.13},.5);if(self.DrawSVGPlugin)tl.fromTo(T('.chispa',s),{drawSVG:'0% 0%'},{drawSVG:'0% 100%',duration:.18,stagger:.02},1.5);return tl},
    s=>{const tl=gsap.timeline();D(tl,T('.a',s),{duration:.5});tl.from(U('.pieza',s),{x:70,opacity:0,duration:.7},.3).from(U('.pieza',s),{scaleY:.86,transformOrigin:'50% 100%',duration:.5,ease:'back.out(3)'},1);if(self.DrawSVGPlugin)tl.from(U('.ok',s),{drawSVG:0,duration:.4},1.4);return tl}];

  /* ---------- Tienda, ficha, proyectos ---------- */
  const resto=()=>{if(U('#port'))return;const m=U('main'),h1=U('h1',m);if(h1)titulo(h1);
    const sub=T('.cab p,.fil>*,.dat>:not(h1):not([hidden]),.obra .tt>:not(h1),.est-c>div>:not(h1),.gra label,.hola .tt>:not(h1),.men,.rs li',m).filter(e=>e.offsetParent&&e.getBoundingClientRect().top<innerHeight);
    if(sub.length)gsap.from(sub,{y:22,opacity:0,duration:.6,stagger:{amount:Math.min(.4,sub.length*.05)},delay:.1,clearProps:'transform,opacity'});
    const z=U('.med .z svg',m);if(z){gsap.set(z,{opacity:0});entra([U('.med .z')],()=>{gsap.set(z,{opacity:1});construye(z)},'0px 0px -25% 0px')}
    const ma=T('.mat>div',m);if(ma.length){gsap.set(ma.map(d=>U('img',d)),{clipPath:'inset(100% 0% 0% 0%)'});entra(ma,v=>{gsap.to(v.map(d=>U('img',d)),{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power4.out',stagger:.12});gsap.from(v.flatMap(d=>T('h2,p',d)),{y:20,opacity:0,stagger:.06,delay:.3})})}
    const ob=T('.obr .r img',m);if(ob.length){gsap.set(ob,{opacity:0,x:80});entra([U('.obr .r')],()=>gsap.to(ob,{x:0,opacity:1,stagger:.08,clearProps:'transform'}))}
    /* En el teléfono no hay mouse: cada proyecto se abre al pasar por el medio */
    if(matchMedia('(hover:none)').matches)T('.pre-l .tarjeta',m).forEach(t=>ScrollTrigger.create({trigger:t,start:'top 42%',end:'bottom 30%',toggleClass:'abre'}))};

  const comun=()=>{const h=T('main h2').filter(e=>!e.closest('.est,.obra,.fin-c,.mat,.base')&&e.offsetParent);gsap.set(h,{visibility:'hidden'});entra(h,v=>v.forEach(e=>titulo(e)),'0px 0px -8% 0px');
    const t=T('main .tarjeta');gsap.set(t,{visibility:'hidden'});entra(t,v=>tarjetas(v),'0px 0px -6% 0px');
    const vi=T('.vids');if(vi.length){const L=T('.vid');gsap.set(L,{clipPath:'inset(100% 0% 0% 0%)'});entra(vi,()=>gsap.to(L,{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power4.out',stagger:.09,clearProps:'clipPath'}))}
    const p=T('.preg details');if(p.length){gsap.set(p,{opacity:0,y:24});entra(p,v=>gsap.to(v,{opacity:1,y:0,stagger:.06,duration:.6,clearProps:'transform'}))}};
  const limpia=()=>{ojos.forEach(o=>o.disconnect());ojos=[];ctx?.revert();ctx=null};
  const Esc=volver=>{limpia();if(volver)return;ctx=gsap.context(()=>{});ctx.add(()=>{inicio();resto();comun()});document.documentElement.classList.remove('mov')};
  /* Productos que llegan después de cargar la página */
  Esc.tarjetas=raiz=>{if(!ctx)return;ctx.add(()=>{const t=T('.tarjeta',raiz);gsap.set(t,{visibility:'hidden'});entra(t,v=>tarjetas(v),'0px 0px -6% 0px')});ScrollTrigger.refresh()};
  /* Telón: los listones cierran la página que dejás y se abren en la que llegás */
  const telon=()=>{const t=document.createElement('div');t.className='telon';t.setAttribute('aria-hidden','true');t.innerHTML='<i></i>'.repeat(9);document.body.append(t);return t};
  const cierra=t=>gsap.fromTo(t.children,{scaleY:0,transformOrigin:'50% 100%'},{scaleY:1.02,duration:.3,ease:'power3.in',stagger:.018});
  const abreT=t=>gsap.to(t.children,{scaleY:0,transformOrigin:'50% 0%',duration:.5,ease:'power3.out',stagger:.025,onComplete:()=>t.remove()});
  Esc.cambia=(pinta,sigue)=>{const t=telon();cierra(t).then(()=>{if(sigue())pinta();abreT(t)})};
  Esc.paso=(el,d)=>gsap.from(el,{x:d*56,opacity:0,duration:.45,clearProps:'transform,opacity'});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    const u=new URL(a.href);if(u.origin!==location.origin||u.pathname===location.pathname||!/(\/|\.html)$/.test(u.pathname))return;
    e.preventDefault();try{sessionStorage.setItem('telon','1')}catch{}const va=()=>{location.href=a.href};const s=setTimeout(va,900);cierra(telon()).then(()=>{clearTimeout(s);va()})});
  /* Al volver con el botón del navegador la página puede venir guardada con el telón cerrado */
  addEventListener('pageshow',e=>{if(e.persisted)document.querySelectorAll('.telon').forEach(t=>t.remove())});
  addEventListener('load',()=>ScrollTrigger.refresh());return Esc})();
}

/* Animaciones de las secciones, con GSAP. Si algo falla, la página queda quieta y completa. */
if(self.gsap&&self.ScrollTrigger&&!self.mcEscenas){self.mcEscenas=true;
gsap.registerPlugin(ScrollTrigger,...[self.SplitText,self.DrawSVGPlugin].filter(Boolean));ScrollTrigger.config({ignoreMobileResize:true});
const mc=gsap.context(()=>{},document);
(()=>{const T=(q,r=document)=>[...r.querySelectorAll(q)],U=(q,r=document)=>r?.querySelector(q);
  const E={ease:'expo.out',duration:1.2},alto=()=>document.querySelector('.js-header,header')?.offsetHeight||0;
  /* Desplazamiento suave, solo con mouse. Se aparta si hay un panel de la tienda abierto, como el carrito */
  if(self.Lenis&&matchMedia('(hover:hover)').matches){const l=new Lenis({lerp:.1,anchors:{offset:-Math.min(150,alto())},allowNestedScroll:true,prevent:()=>/hidden|clip/.test(getComputedStyle(document.body).overflowY)});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  const entra=(els,hacer,m='0px 0px -12% 0px')=>{if(!els.length)return;const o=new IntersectionObserver(L=>{const v=L.filter(x=>x.isIntersecting).map(x=>x.target);if(!v.length)return;v.forEach(e=>o.unobserve(e));hacer(v)},{rootMargin:m});els.forEach(e=>o.observe(e))};
  /* Título: cada renglón sube desde su línea de piso */
  const titulo=(e,delay=0)=>{if(!self.SplitText||!e.offsetParent)return gsap.set(e,{visibility:'visible'});gsap.set(e,{visibility:'visible'});
    let s=SplitText.create(e,{type:'lines',mask:'lines',linesClass:'mc-ren'});return gsap.from(s.lines,{yPercent:112,duration:1.4,ease:'expo.out',stagger:.12,delay,onComplete:()=>s.revert()})};
  const cuenta=(t,tl,en)=>{const m=t.textContent.match(/^(\d+) cm$/);if(!m)return;const o={v:0};tl.to(o,{v:+m[1],duration:.9,ease:'power2.out',onUpdate:()=>t.textContent=Math.round(o.v)+' cm'},en)};
  /* Dibujo: primero la persona, después el hierro, los listones de a uno y al final las cotas */
  const construye=(svg,{rapido=false}={})=>{const l=T('.linea,.ln',svg).filter(e=>!e.closest('.den')),h=T('.hierro,.hoja>rect:first-child',svg),w=T('.madera,.hoja>rect:not(:first-child)',svg),c=T('.cota,.co',svg),x=T('text',svg),den=U('.den',svg),tl=gsap.timeline();
    if(den)tl.set(den,{autoAlpha:0},0);
    if(l.length&&self.DrawSVGPlugin)tl.from(l,{drawSVG:0,duration:rapido?.6:1.2,ease:'power2.inOut'},0);
    if(h.length)tl.from(h,{scaleY:0,transformOrigin:'50% 100%',duration:.6,stagger:.04},rapido?0:.25);
    if(w.length)tl.from(w,{scaleY:0,transformOrigin:'50% 100%',duration:.55,stagger:{amount:rapido?.3:.55}},rapido?.1:.4);
    if(c.length&&self.DrawSVGPlugin)tl.from(c,{drawSVG:'50% 50%',duration:.7,ease:'power2.inOut'},rapido?.3:.8);
    x.forEach(t=>{tl.from(t,{opacity:0,duration:.3},rapido?.4:.9);cuenta(t,tl,rapido?.4:.9)});if(den)tl.set(den,{autoAlpha:1});return tl};
  const D=(tl,e,o={},en)=>self.DrawSVGPlugin?tl.from(e,{drawSVG:0,duration:.7,ease:'power2.inOut',...o},en):tl;
  const PASO=[
    s=>{const tl=gsap.timeline();D(tl,T('.a',s),{stagger:.12});tl.from(T('.sol',s),{scale:0,transformOrigin:'50% 50%',ease:'back.out(2)',duration:.5},.5).from(T('.mira',s),{scale:1.5,opacity:0,transformOrigin:'50% 50%',duration:.45},.9).to(U('.ob',s),{scale:.6,transformOrigin:'50% 50%',duration:.1,yoyo:true,repeat:1},1.45).fromTo(U('.fl',s),{opacity:0},{opacity:1,duration:.07,yoyo:true,repeat:1,repeatDelay:.05},1.5).to(s,{rotation:-4,transformOrigin:'50% 100%',duration:.12,yoyo:true,repeat:1},1.5);return tl},
    s=>{const tl=gsap.timeline(),l=U('.lapiz',s);tl.from(U('.hoja',s),{scaleY:0,transformOrigin:'50% 0%',duration:.5});D(tl,U('.a',s),{duration:1.3},.4);tl.fromTo(l,{x:42,y:72,opacity:0},{opacity:1,duration:.1},.35).to(l,{keyframes:[{x:42,y:28},{x:78,y:28},{x:78,y:72},{x:42,y:72}],duration:1,ease:'power1.inOut'},.45);D(tl,T('.b',s),{stagger:.1,duration:.4},1.3);D(tl,U('.n',s),{duration:.5},1.6);tl.to(l,{x:82,y:20,duration:.5},1.6);return tl},
    s=>{const tl=gsap.timeline();D(tl,U('.a',s),{duration:.7});tl.from(T('.madera',s),{y:-34,opacity:0,rotation:i=>i%2?7:-7,transformOrigin:'50% 50%',duration:.5,ease:'bounce.out',stagger:.13},.5);if(self.DrawSVGPlugin)tl.fromTo(T('.chispa',s),{drawSVG:'0% 0%'},{drawSVG:'0% 100%',duration:.18,stagger:.02},1.5);return tl},
    s=>{const tl=gsap.timeline();D(tl,T('.a',s),{duration:.5});tl.from(U('.pieza',s),{x:70,opacity:0,duration:.7},.3).from(U('.pieza',s),{scaleY:.86,transformOrigin:'50% 100%',duration:.5,ease:'back.out(3)'},1);if(self.DrawSVGPlugin)tl.from(U('.ok',s),{drawSVG:0,duration:.4},1.4);return tl}];
  const profundidad=els=>els.forEach(i=>{i.classList.add('mc-par');gsap.fromTo(i,{scale:1.16,yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:i.closest('div'),start:'top bottom',end:'bottom top',scrub:true}})});
  const S=n=>U('[data-mc="'+n+'"]');
  document.fonts.ready.then(()=>{
    /* Portada: los balcones suben uno detrás de otro y al bajar se separan. Si ya se la vio quieta, no se repite la entrada */
    const p=S('portada'),mm=gsap.matchMedia();if(p){const L=T('.mc-bals li',p),tarde=performance.now()>1500;[U('h1',p),...T('.mc-hb>*',p),...L].forEach(e=>e.style.animation='none');
      if(!tarde){titulo(U('h1',p),.1);gsap.from(T('.mc-hb>*',p),{...E,y:40,opacity:0,stagger:.1,delay:.55,clearProps:'transform,opacity'});gsap.from(L,{y:innerHeight*.55,rotation:i=>i%2?2:-2,transformOrigin:'50% 100%',duration:1.7,ease:'expo.out',stagger:.1,delay:.15,clearProps:'transform'});gsap.from(T('.mc-bfo>span:first-child',p),{scale:1.5,duration:2.1,ease:'expo.out',stagger:.1,delay:.15})}
      mm.add('(min-width:861px)',()=>{T('.mc-bal',p).forEach((e,i)=>gsap.to(e,{y:[-20,-64,-34,-88,-48,-70][i%6],ease:'none',scrollTrigger:{trigger:p,start:'top top',end:'bottom top',scrub:1}}))})}
    /* La cinta avanza con el desplazamiento, nunca sola */
    const ci=U('p',S('cinta'));if(ci)gsap.fromTo(ci,{xPercent:0},{xPercent:-33.33,ease:'none',scrollTrigger:{trigger:ci.parentNode,start:'top bottom',end:'+=2600',scrub:1.2}});
    const lejos=e=>e.getBoundingClientRect().top>innerHeight*.9;
    const of=T('.mc-of',S('ofertas')||p||document).filter(lejos);if(of.length){gsap.set(of,{x:260,opacity:0});entra([of[0].parentNode],()=>gsap.to(of,{x:0,opacity:1,duration:1.6,ease:'expo.out',stagger:.09,clearProps:'transform,opacity'}))}
    const ve=T('.mc-bento .mc-tar').filter(lejos);gsap.set(ve,{y:90,opacity:0});entra(ve,v=>gsap.to(v,{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.09,clearProps:'transform,opacity'}),'0px 0px 40px 0px');
    /* Títulos: solo los que están más abajo */
    T('.mc:not(.mc-cotizador) h2').filter(e=>e.getBoundingClientRect().top>innerHeight&&!e.closest('.mc-estudio,.mc-obra')).forEach(e=>{gsap.set(e,{visibility:'hidden'});entra([e],()=>titulo(e))});
    const n=S('necesidades');if(n){const a=T('.mc-nec',n).filter(e=>e.getBoundingClientRect().top>innerHeight*.9);gsap.set(a.map(e=>U('div',e)),{y:90,opacity:0});
      entra(a,v=>{gsap.to(v.map(e=>U('div',e)),{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.1});gsap.from(v.flatMap(e=>T('b,small',e)),{...E,y:20,opacity:0,stagger:.05,delay:.3,clearProps:'all'})});profundidad(T('.mc-nec img',n))}
    /* El divisor crece hasta su medida, con el mismo control que usa la persona */
    const d=S('divisor');if(d){const r=U('input',d);let toco=false;['pointerdown','keydown'].forEach(k=>r.addEventListener(k,()=>toco=true));const mide=v=>{const x=Math.round(v/5)*5;if(toco||+r.value===x)return;r.value=x;r.dispatchEvent(new Event('input'))};
      if(d.getBoundingClientRect().top>innerHeight){mide(+r.min);entra([U('.mc-z',d)],()=>{const o={v:+r.min};gsap.to(o,{v:120,duration:1.5,ease:'power2.inOut',onUpdate:()=>mide(o.v)})},'0px 0px -25% 0px')}profundidad(T('.mc-fo img',d))}
    /* La puerta se abre con el scroll. Si la persona la mueve, manda ella */
    const q=S('puerta');if(q){const r=U('input',q);let mano=false;['pointerdown','keydown'].forEach(k=>r.addEventListener(k,()=>mano=true));const o={p:0};gsap.to(o,{p:100,ease:'none',onUpdate:()=>{if(mano)return;r.value=Math.round(o.p);r.dispatchEvent(new Event('input'))},scrollTrigger:{trigger:U('.mc-c',q),start:'top 65%',end:'bottom 85%',scrub:.4}});if(q.getBoundingClientRect().top>innerHeight){r.value=0;r.dispatchEvent(new Event('input'))}}
    const vi=S('videos');if(vi){const a=T('.mc-vid',vi).filter(()=>vi.getBoundingClientRect().top>innerHeight);gsap.set(a,{y:90,opacity:0});if(a.length)entra([U('.mc-vids',vi)],()=>gsap.to(a,{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.08,clearProps:'transform,opacity'}))}
    const pr=S('proyectos');if(pr){const a=T('.mc-pro',pr).filter(e=>e.getBoundingClientRect().top>innerHeight*.9),f=e=>U('div',e);gsap.set(a.map(f),{y:90,opacity:0});entra(a,v=>gsap.to(v.map(f),{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.1,clearProps:'transform,opacity'}))}
    const ta=S('taller');if(ta){const a=T('.mc-ma>div',ta).filter(e=>e.getBoundingClientRect().top>innerHeight*.9);gsap.set(a,{y:90,opacity:0});entra(a,v=>gsap.to(v,{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.1,clearProps:'transform,opacity'}));profundidad(T('.mc-ma img',ta))}
    /* Proceso: cada hoja tapa a la anterior, que se aleja */
    const pa=S('pasos');if(pa){const H=T('.mc-pila>li',pa),orden=['foto','plano','taller','instalado'];H.forEach((li,i)=>{const s=U('[data-ilu]',li),tl=s&&PASO[orden.indexOf(s.dataset.ilu)]?.(s);if(tl){tl.pause(0);entra([s],()=>tl.play(),'0px 0px -25% 0px')}
      if(H[i+1])gsap.to(U('.mc-hoj',li),{scale:.9,rotation:i%2?1.2:-1.2,ease:'none',scrollTrigger:{trigger:H[i+1],start:'top bottom',end:()=>'top '+(Math.min(150,alto())+16)+'px',scrub:true}})})}
    /* La frase del taller se enciende al leerla */
    const f=U('h2',S('estudio'));if(f&&self.SplitText){const s=SplitText.create(f,{type:'words'});gsap.fromTo(s.words,{opacity:.5},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:f,start:'top 80%',end:'bottom 62%',scrub:.3}})}
  })})()}

/* Escenas con GSAP. Se llama una vez por página o ruta: Esc().
   Si GSAP no carga o la persona pidió menos movimiento, Esc no existe y todo se ve quieto y completo. */
if(self.gsap&&self.ScrollTrigger&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
gsap.registerPlugin(ScrollTrigger,...[self.SplitText,self.DrawSVGPlugin].filter(Boolean));
ScrollTrigger.config({ignoreMobileResize:true});gsap.defaults({ease:'expo.out',duration:1.2});
/* Desplazamiento suave con mouse. En el teléfono manda el del sistema, que ya es suave */
if(self.Lenis&&matchMedia('(hover:hover)').matches){const l=self.Suave=new Lenis({lerp:.1,virtualScroll:({event:e})=>!(e.type==='wheel'&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))),anchors:{offset:-88}});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
self.Esc=(()=>{let ctx,ojos=[];
  const T=(q,r=document)=>[...r.querySelectorAll(q)],U=(q,r=document)=>r.querySelector(q);
  /* Entradas con IntersectionObserver: no se desacomodan cuando un filtro cambia el alto de la página */
  const entra=(els,hacer,m='0px 0px -12% 0px')=>{if(!els.length)return;const o=new IntersectionObserver(L=>{const v=L.filter(x=>x.isIntersecting).map(x=>x.target);if(!v.length)return;v.forEach(e=>o.unobserve(e));ctx.add(()=>hacer(v))},{rootMargin:m});els.forEach(e=>o.observe(e));ojos.push(o)};

  /* Título: cada renglón sube desde su línea de piso */
  const titulo=(e,delay=0)=>{if(!self.SplitText||!e.offsetParent)return gsap.set(e,{visibility:'visible',opacity:1});gsap.set(e,{visibility:'visible',opacity:1});
    let s=SplitText.create(e,{type:'lines',mask:'lines',linesClass:'ren'});return gsap.from(s.lines,{yPercent:112,duration:1.4,ease:'expo.out',stagger:.12,delay,onComplete:()=>s.revert()})};
  const cuenta=(t,tl,en)=>{const m=t.textContent.match(/^(\d+) cm$/);if(!m)return;const o={v:0};tl.to(o,{v:+m[1],duration:.9,ease:'power2.out',onUpdate:()=>t.textContent=Math.round(o.v)+' cm'},en)};
  /* Dibujo: primero la persona, después el hierro, los listones de a uno y al final las cotas */
  const construye=(svg,{rapido=false}={})=>{const l=T('.linea,.ln',svg).filter(e=>!e.closest('#den')),h=T('.hierro,#hoja>rect:first-child',svg),w=T('.madera,#hoja>rect:not(:first-child)',svg),c=T('.cota,.co',svg),x=T('text',svg),den=U('#den',svg),tl=gsap.timeline();
    if(den)tl.set(den,{autoAlpha:0},0);
    if(l.length&&self.DrawSVGPlugin)tl.from(l,{drawSVG:0,duration:rapido?.6:1.2,ease:'power2.inOut'},0);
    if(h.length)tl.from(h,{scaleY:0,transformOrigin:'50% 100%',duration:.6,stagger:.04},rapido?0:.25);
    if(w.length)tl.from(w,{scaleY:0,transformOrigin:'50% 100%',duration:.55,stagger:{amount:rapido?.3:.55}},rapido?.1:.4);
    if(c.length&&self.DrawSVGPlugin)tl.from(c,{drawSVG:'50% 50%',duration:.7,ease:'power2.inOut'},rapido?.3:.8);
    x.forEach(t=>{tl.from(t,{opacity:0,duration:.3},rapido?.4:.9);cuenta(t,tl,rapido?.4:.9)});if(den)tl.set(den,{autoAlpha:1});return tl};

  /* Tarjetas: la foto se destapa desde el piso y el plano se dibuja encima */
  const tarjetas=(els,delay=0)=>{if(!els.length)return;const f=els.map(e=>U('.foto',e)).filter(Boolean),im=els.flatMap(e=>T('.foto>img',e)),tx=els.flatMap(e=>T('.tx,:scope>b',e));gsap.set(els,{visibility:'visible',opacity:1});
    gsap.from(f,{y:60,opacity:0,duration:1.1,stagger:.08,delay,clearProps:'transform,opacity'});
    gsap.from(im,{scale:1.22,duration:1.9,stagger:.08/Math.max(1,im.length/els.length),delay,clearProps:'transform'});gsap.from(tx,{y:34,opacity:0,duration:1.2,stagger:.09,delay:delay+.25,clearProps:'all'});};

  /* ---------- Inicio ---------- */
  const inicio=()=>{const port=U('#port');if(!port)return;const mm=gsap.matchMedia();
    /* Portada: entra el texto y, al bajar, la portada se achica como una tarjeta */
    const h=U('h1',port);gsap.set(h,{visibility:'visible',opacity:1});gsap.from(T('h1>span[aria-hidden]',port),{y:70,opacity:0,stagger:.09,delay:.1,clearProps:'transform,opacity'});gsap.from(T('.hb>*',port),{y:36,opacity:0,stagger:.1,delay:.45,clearProps:'transform,opacity'});
    gsap.fromTo(port,{clipPath:'inset(0% 0% 0% 0% round 0px)'},{clipPath:'inset(0% 3% 4% 3% round 34px)',ease:'none',scrollTrigger:{trigger:port,start:'top top+=90',end:'bottom 25%',scrub:true}});
    /* La cinta corre sola. Al deslizar acelera, y vuelve a su ritmo */
    const ci=U('.cinta p'),an=ci.getAnimations?.()[0];if(an){const v={r:1};ScrollTrigger.create({trigger:'.cinta',start:'top bottom',end:'bottom top',onUpdate:s=>{gsap.killTweensOf(v);v.r=Math.min(5,1+Math.abs(s.getVelocity())/500);an.updatePlaybackRate(v.r);gsap.to(v,{r:1,duration:1.2,ease:'power2.out',onUpdate:()=>an.updatePlaybackRate(v.r)})}})}
    const ri=U('#riel');entra([ri],()=>gsap.from(T('.of',ri),{x:160,opacity:0,duration:1.2,stagger:.08,clearProps:'transform,opacity'}),'0px 0px 10% 0px');
    /* La puerta se abre y vuelve a la mitad una sola vez, para mostrar que se puede mover. Si la persona la toca, manda ella */
    const cr=U('#cr'),pon=v=>{cr.value=v;cr.dispatchEvent(new Event('input'))};let gesto;['pointerdown','keydown'].forEach(n=>cr.addEventListener(n,()=>gesto?.kill()));
    pon(0);entra([U('#c')],()=>{const o={v:0};gesto=gsap.timeline({onUpdate:()=>pon(o.v)}).to(o,{v:92,duration:1.5,ease:'power3.inOut'},.2).to(o,{v:50,duration:1.1,ease:'power3.inOut'},'+=.35')},'0px 0px -30% 0px');
    /* Proceso: las hojas entran de costado, una atrás de otra */
    const H=T('.pila li');gsap.set(H,{x:140,opacity:0});entra([U('.pila')],()=>gsap.to(H,{x:0,opacity:1,duration:1.2,stagger:.1,clearProps:'transform,opacity'}),'0px 0px -8% 0px');
    /* El divisor crece hasta su medida, con el mismo control que usa la persona */
    const ra=U('#ra'),mide=v=>{const n=Math.round(v/5)*5;if(+ra.value===n)return;ra.value=n;ra.dispatchEvent(new Event('input',{bubbles:true}))};let crece;['pointerdown','keydown'].forEach(n=>ra.addEventListener(n,()=>crece?.kill()));mide(30);
    entra([U('#z')],()=>{const o={v:30};crece=gsap.to(o,{v:120,duration:1.6,ease:'power2.inOut',onUpdate:()=>mide(o.v)})},'0px 0px -20% 0px');
    const rs=T('.rs-t');gsap.set(rs,{y:70,opacity:0});entra([U('.res-l')],()=>gsap.to(rs,{y:0,opacity:1,duration:1.1,stagger:.1,clearProps:'transform,opacity'}),'0px 0px 5% 0px');
    /* Quién lo hace: la frase se enciende al leerla */
    const fr=U('.est h2');if(self.SplitText){const s=SplitText.create(fr,{type:'words'});gsap.fromTo(s.words,{opacity:.72},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:fr,start:'top 85%',end:'bottom 60%',scrub:1}})}};
  /* ---------- Tienda, ficha, proyectos ---------- */
  const resto=()=>{if(U('#port'))return;const m=U('main'),h1=U('h1',m);if(h1)titulo(h1);
    const sub=T('.cab p,.barra>*,.dat>:not(h1):not([hidden]),.obra .tt>:not(h1),.est-c>div:first-child>:not(h1),.gra label,.men,.rs li',m).filter(e=>e.offsetParent&&e.getBoundingClientRect().top<innerHeight);
    if(sub.length)gsap.from(sub,{y:22,opacity:0,duration:.6,stagger:{amount:Math.min(.4,sub.length*.05)},delay:.1,clearProps:'transform,opacity'});
    const z=U('.med .z svg.dibujo',m);if(z){gsap.set(z,{opacity:0});entra([U('.med .z')],()=>{gsap.set(z,{opacity:1});construye(z)},'0px 0px -25% 0px')}
    const ma=T('.ma',m);if(ma.length){gsap.set(ma.map(d=>U('img',d)),{clipPath:'inset(100% 0% 0% 0%)'});entra(ma,v=>{gsap.to(v.map(d=>U('img',d)),{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power4.out',stagger:.12});gsap.from(v.flatMap(d=>T('h3,p',d)),{y:20,opacity:0,stagger:.06,delay:.3})})}
    const zi=U('.med .z',m);if(zi&&!z){gsap.set(zi,{opacity:0,y:70,scale:.94});entra([zi],()=>gsap.to(zi,{opacity:1,y:0,scale:1,duration:1.3,clearProps:'transform,opacity'}),'0px 0px -5% 0px')}
    const he=T('.hecho li',m);if(he.length){gsap.set(he,{opacity:0,x:50});entra([U('.hecho ul',m)],()=>{gsap.to(he,{opacity:1,x:0,stagger:.12,clearProps:'transform,opacity'});if(self.DrawSVGPlugin)gsap.from(T('.hecho path',m),{drawSVG:0,duration:.7,stagger:.12,delay:.25,ease:'power2.out'})})}
    const ob=T('.obr .riel img',m);if(ob.length){gsap.set(ob,{opacity:0,x:80});entra([U('.obr .riel')],()=>gsap.to(ob,{x:0,opacity:1,stagger:.08,clearProps:'transform'}))}
    /* Proyectos: la puerta se abre a medida que se baja, y aparecen los sellos con lo que había adentro */
    const tel=U('.tel',m);if(tel){const p=U('.tel-p',tel),s=T('.tel h1 span',m),se=T('.sello',tel);document.documentElement.classList.add('mueve');const an=innerWidth>860?.012:0;
      gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:tel,start:'top 88px',end:'bottom bottom',scrub:.6}}).fromTo(p,{'--p':'0%'},{'--p':'100%',duration:.62},.06).fromTo(p,{scale:.86},{scale:1,duration:.7},0).fromTo(s[0],{x:0},{x:-innerWidth*an,duration:.7},0).fromTo(s[1],{x:0},{x:innerWidth*an,duration:.7},0)
        .fromTo(se,{scale:0,rotation:-90},{scale:1,rotation:0,duration:.16,stagger:.13,ease:'back.out(1.8)'},.4)}
    T('.obra .comp',m).forEach(c=>{const i=U('input',c),pon=v=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))};let g;['pointerdown','keydown'].forEach(n=>i.addEventListener(n,()=>g?.kill()));pon(0);entra([c],()=>{const o={v:0};g=gsap.timeline({onUpdate:()=>pon(o.v)}).to(o,{v:94,duration:1.5,ease:'power3.inOut'},.25).to(o,{v:56,duration:1.1,ease:'power3.inOut'},'+=.5')},'0px 0px -30% 0px')});
    const pj=T('.pj',m);if(pj.length){gsap.set(pj,{opacity:0,x:120});entra([U('.pjs')],()=>gsap.to(pj,{opacity:1,x:0,duration:1.2,stagger:.1,clearProps:'transform,opacity'}))}};

  const comun=()=>{const m=document.querySelector('main');
    const ab=T('.abani img',m);if(ab.length){gsap.set(ab,{x:i=>[160,0,-160][i],rotation:i=>[14,0,-14][i],opacity:0});entra([U('.abani',m)],()=>gsap.to(ab,{x:0,rotation:0,opacity:1,duration:1.4,stagger:.08,clearProps:'transform,opacity'}))}
    const zs=T('.zz .sello',m);if(zs.length){gsap.set(zs,{scale:0,rotation:-90});entra([U('.zz',m)],()=>gsap.to(zs,{scale:1,rotation:0,duration:.8,delay:.5,stagger:.2,ease:'back.out(1.8)',clearProps:'transform'}),'0px 0px -20% 0px')}
    const h=T('main h2').filter(e=>!e.closest('.est,.pila,.pj,.obra,.fin-c,.base')&&e.offsetParent);gsap.set(h,{opacity:0});entra(h,v=>v.forEach(e=>titulo(e)),'0px 0px 2% 0px');
    const ri=T('main .riel').filter(r=>r.children.length&&!r.closest('.obr')&&!U('.base',r));ri.forEach(r=>{gsap.set(r.children,{opacity:0,x:90});entra([r],()=>gsap.to(r.children,{opacity:1,x:0,duration:1.2,stagger:.08,clearProps:'transform,opacity'}),'0px 0px 8% 0px')});
    const t=T('main .tarjeta').filter(x=>!x.closest('.riel'));gsap.set(t,{opacity:0});entra(t,v=>tarjetas(v),'0px 0px 12% 0px');
    const vi=T('.vids');if(vi.length){const L=T('.vid');gsap.set(L,{y:60,opacity:0});entra(vi,()=>gsap.to(L,{y:0,opacity:1,duration:1.1,stagger:.08,clearProps:'transform,opacity'}),'0px 0px 15% 0px')}
    const p=T('.preg details');if(p.length){gsap.set(p,{opacity:0,y:50,scale:.96});entra(p,v=>gsap.to(v,{opacity:1,y:0,scale:1,stagger:.07,duration:.9,clearProps:'transform,opacity'}),'0px 0px 4% 0px')}};
  const limpia=()=>{document.documentElement.classList.remove('mueve');ojos.forEach(o=>o.disconnect());ojos=[];ctx?.revert();ctx=null};
  const Esc=volver=>{limpia();if(volver)return;ctx=gsap.context(()=>{});ctx.add(()=>{inicio();resto();comun()});document.documentElement.classList.remove('mov')};
  /* Productos que llegan después de cargar la página */
  Esc.tarjetas=raiz=>{if(!ctx)return;ctx.add(()=>{const t=T('.tarjeta',raiz);gsap.set(t,{opacity:0});entra(t,v=>tarjetas(v),'0px 0px 12% 0px')});ScrollTrigger.refresh()};
  /* Telón: los listones cierran la página que dejás y se abren en la que llegás */
  const telon=()=>{const t=document.createElement('div');t.className='telon';t.setAttribute('aria-hidden','true');t.innerHTML='<i></i>';document.body.append(t);return t};
  const cierra=t=>gsap.fromTo(t.children,{yPercent:110},{yPercent:0,duration:.6,ease:'expo.inOut'});
  const abreT=t=>gsap.to(t.children,{yPercent:-110,duration:.8,ease:'expo.inOut',onComplete:()=>t.remove()});
  Esc.cambia=(pinta,sigue)=>{const t=telon();cierra(t).then(()=>{if(sigue())pinta();abreT(t)})};
  Esc.paso=(el,d)=>gsap.from(el,{x:d*56,opacity:0,duration:.45,clearProps:'transform,opacity'});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    const u=new URL(a.href);if(u.origin!==location.origin||u.pathname===location.pathname||!/(\/|\.html)$/.test(u.pathname))return;
    e.preventDefault();try{sessionStorage.setItem('telon','1')}catch{}const va=()=>{location.href=a.href};const s=setTimeout(va,900);cierra(telon()).then(()=>{clearTimeout(s);va()})});
  /* Al volver con el botón del navegador la página puede venir guardada con el telón cerrado */
  addEventListener('pageshow',e=>{if(e.persisted){document.querySelectorAll('.telon').forEach(t=>t.remove());ScrollTrigger.refresh()}});
  addEventListener('load',()=>ScrollTrigger.refresh());return Esc})();
}

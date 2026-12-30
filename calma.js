/* Pausar animaciones: la persona lo elige en el pie o con el teclado, y queda guardado. Hace que todo el sitio se comporte como con "reducir movimiento" */
{let v=false;try{v=localStorage.getItem('calma')==='1'}catch{}
if(v){const m=matchMedia.bind(window);window.matchMedia=q=>m(/prefers-reduced-motion/.test(q)?'all':q);
  for(const s of document.styleSheets)try{for(const r of s.cssRules)if(r.media&&/prefers-reduced-motion/.test(r.media.mediaText))r.media.mediaText='all'}catch{}}
self.Calma={si:v,cambia(){try{localStorage.setItem('calma',v?'0':'1');sessionStorage.setItem('calma-foco','1')}catch{}location.reload()}}}

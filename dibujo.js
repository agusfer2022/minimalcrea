/* Dibuja un mueble en elevación, a escala: 1 unidad = 1 cm.
   dibujo({tipo:'guardado', ancho:102, alto:190}, {persona:true, cotas:true}) devuelve un SVG como texto.
   Tipos: divisor, guardado, baulera, banqueta, arrime, mesa, barra, set, nido, cerramiento. Se suman más en TIPOS. */
const hierro=(x,y,w,h)=>`<rect class="hierro" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const madera=(x,y,w,h)=>`<rect class="madera" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
/* Listones con ancho parejo: cambia la cantidad, no el ancho */
const verticales=(x,y,w,h,paso=9.8)=>{const n=Math.max(1,Math.round(w/paso)),p=w/n;return Array.from({length:n},(_,i)=>madera(x+i*p,y,p-1.2,h)).join('')};
const horizontales=(w,h,paso=9.2)=>{const n=Math.max(1,Math.round(h/paso)),p=h/n;return Array.from({length:n},(_,i)=>madera(0,i*p,w,p-2.7)).join('')};
const TIPOS={
  divisor:(a,h)=>horizontales(a,h),
  guardado:(a,h)=>hierro(0,0,a,h)+verticales(0,0,a*.86,h),
  baulera:(a,h)=>hierro(0,4,a,h-4)+madera(0,0,a,4)+verticales(3,7,a*.56,h-10),
  banqueta:(a,h)=>madera(0,0,a,3)+hierro(0,3,2,h-3)+hierro(a-2,3,2,h-3)+hierro(0,h-20,a,2)+hierro(0,h-2,a,2),
  arrime:(a,h)=>hierro(0,0,a,3)+hierro(0,0,2,h)+hierro(0,h-2,a,2),
  mesa:(a,h)=>hierro(0,0,a,3)+hierro(0,0,2,h)+hierro(a-2,0,2,h)+hierro(0,h-2,a,2),
  /* La baranda es solo referencia: por eso va en línea fina y sin cota de alto */
  barra:(a,h)=>`<path class="linea" opacity=".35" d="M0 8h${a}${Array.from({length:Math.floor(a/12)+1},(_,i)=>`M${Math.min(a-.5,i*12+.5)} 8V${h}`).join('')}"/>`+madera(0,-8,a,8)+madera(0,1,a,3)+hierro(8,4,2,20)+hierro(a-10,4,2,20),
  set:(a,h)=>TIPOS.barra(a,h)+[a*.27-15,a*.73-15].map(x=>`<g transform="translate(${x} ${h-75})">${TIPOS.banqueta(30,75)}</g>`).join(''),
  nido:(a,h)=>TIPOS.mesa(a,h)+`<g transform="translate(5 ${h-40})">${TIPOS.mesa(40,40)}</g>`,
  cerramiento:(a,h)=>horizontales(a,h)+Array.from({length:Math.ceil(a/150)+1},(_,i,n=Math.ceil(a/150))=>hierro(i*(a-4)/n,0,4,h)).join('')
};
const PERSONA='<g class="persona"><circle cx="23" cy="12" r="11.500"/><path d="M13 28H33Q46 28 46 41V84a4.500 4.500 0 0 1-9 0V50h-.5V163a6 6 0 0 1-12 0V102h-3v61a6 6 0 0 1-12 0V50H9V84a4.500 4.500 0 0 1-9 0V41Q0 28 13 28z"/></g>';
function dibujo({tipo,ancho,alto,nombre='Mueble'},{persona=false,cotas=false,lienzo=ancho,cotaAlto=true,espacio=0}={}){
  if(!TIPOS[tipo])throw new Error('Tipo de dibujo desconocido: '+tipo);
  const px=persona?74:0,izq=cotas&&!persona?26:0,arr=cotas?26:0,techo=Math.max(alto,persona?170:0);
  const W=px+izq+lienzo+(cotas?14:0),H=techo+arr,y=H-alto,x=px+izq;
  return `<svg class="dibujo" style="--w:${W}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${nombre}, ${ancho} cm de ancho${cotaAlto?` por ${alto} de alto`:''}${persona?', junto a una persona de 1,70 m':''}">`+
    (persona?`<g transform="translate(0 ${H-170})">${PERSONA}</g>`:'')+
    (espacio?`<rect class="espacio" x="${x}" y="0" width="${espacio}" height="${H}"/>`:'')+
    `<g transform="translate(${x} ${y})">${TIPOS[tipo](ancho,alto)}</g>`+
    (cotas?`<path class="cota" d="M${x} ${y-9}h${ancho}M${x} ${y-14}v10M${x+ancho} ${y-14}v10${cotaAlto?`M${x-10} ${y}v${alto}M${x-15} ${y}h10`:''}"/><text x="${x+ancho/2}" y="${y-14}" text-anchor="middle">${ancho} cm</text>${cotaAlto?`<text transform="translate(${x-14} ${y+alto/2}) rotate(-90)" text-anchor="middle">${alto} cm</text>`:''}`:'')+'</svg>';
}
/* Vista desde arriba: ancho por profundidad */
const planta=({ancho,profundidad,nombre='Mueble'})=>`<svg class="dibujo" viewBox="0 0 ${ancho+34} ${profundidad+26}" role="img" aria-label="${nombre} visto desde arriba: ${ancho} cm de ancho por ${profundidad} de profundidad"><rect class="madera" x="26" y="24" width="${ancho}" height="${profundidad}"/><path class="cota" d="M26 15h${ancho}M26 10v10M${26+ancho} 10v10M16 24v${profundidad}M11 24h10M11 ${24+profundidad}h10"/><text x="${26+ancho/2}" y="9" text-anchor="middle">${ancho} cm</text><text transform="translate(11 ${24+profundidad/2}) rotate(-90)" text-anchor="middle">${profundidad} cm</text></svg>`;

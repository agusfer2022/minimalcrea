/* Título, descripción y datos de producto por ruta. Los textos salen de seo.json.
   En Tiendanube esto lo entrega el servidor: seo.json queda como texto para cargar ahí. */
self.Seo=(()=>{const textos=fetch('seo.json').then(r=>r.json()).catch(()=>({}));
  const meta=(sel,v)=>document.querySelector(sel)?.setAttribute('content',v);
  return async(clave,{producto,fotos=[],titulo=true}={})=>{document.getElementById('ld')?.remove();
    if(producto?.variantes.length){const v=producto.variantes.map(x=>x.precio),s=document.createElement('script');s.type='application/ld+json';s.id='ld';
      s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:producto.nombre,description:producto.linea,image:fotos.map(f=>new URL(f.src,location.href).href),brand:{'@type':'Brand',name:'Minimalcrea'},material:producto.material,offers:{'@type':'AggregateOffer',priceCurrency:'ARS',lowPrice:Math.min(...v),highPrice:Math.max(...v),offerCount:v.length}}).replace(/</g,'\\u003c');document.head.append(s)}
    const t=(await textos)[clave];if(!t)return;if(titulo){document.title=t.titulo;meta('[property="og:title"]',t.titulo)}meta('[name=description]',t.descripcion);meta('[property="og:description"]',t.descripcion)}})();

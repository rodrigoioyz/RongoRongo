'use strict'
// Prueba retrospectiva. Se usa 007/Rei para localizar, sin elegir una glosa para las figuras.
const {O,capa,plano,L,matrices,buscar}=require('./cadenaEntre'),{salida}=require('./base')
const {casos}=require('./vecinos522.json')
const comunes=a=>a.length?[...new Set(a[0].filter(x=>a.every(t=>t.includes(x))))]:[]
function extraer(o){
 const filas=capa(o).flatMap(({id,g,filas:f})=>{
  const gs=g.flatMap((t,i)=>t.includes(7)?[i+1]:[]),ws=f.flatMap((t,i)=>t.voz.includes(194)?[i]:[])
  if(gs.length!==ws.length)return []
  const z=plano(g)
  return z.flatMap(({x,G},i)=>x!==7?[]:[-1,1].flatMap(d=>{
   const signo=z[i+d]?.x
   if(![99,522].includes(signo))return []
   const k=ws[gs.indexOf(G)]
   return [{id,G,signo,d,W:f[k].W,vecino:f[k+d]?.voz||[],opuesto:f[k-d]?.voz||[]}]
  }))
 })
 const por=a=>comunes(a.map(v=>v.vecino))
 const grupos=['A','C',99,522].map(x=>({x,palabras:por(filas.filter(t=>t.signo===x||t.id[0]===x))}))
 return {filas,todos:por(filas),grupos,opuestos:comunes(filas.map(v=>v.opuesto))}
}
const datos=O.map(extraer)
// Aplicar la regla secundaria de Aa4 y Cb12 a los destinos publicados previamente.
// Se muestran también las abstenciones. No desplazamos nunca el destino.
const otras=casos.filter(t=>!datos[0].filas.some(s=>s.id===t.id&&t.G===s.G+s.d)).map(t=>{
 const f=L.find(a=>a.id===t.id).f
 const v=f.find(w=>w.W===t.destino)?.voz||[],k=v.indexOf(48)
 return {id:t.id,G:t.G,s:t.s,destino:t.destino,voz:v,titulo:k!==-1,kuaDespues:k!==-1&&v[k+1]===16,kuaAntes:k>0&&v[k-1]===16}
})
// La pareja y su entorno en las líneas no recitadas se conservan aunque falte un extremo.
const entornos=matrices.map(m=>[[99,7],[522,7],[7,99],[7,522]].flatMap(q=>buscar(m,q).map(t=>({
 id:t.id,G:t.G,q,iz:t.iz.map(u=>u.x),de:t.de.map(u=>u.x),
 siguiente:/^H[ra]3$/.test(t.id)&&!t.de.length?m.find(u=>u[0]===t.id.slice(0,-1)+'4')?.[1]?.[0]:undefined
}))))
salida('ciegoEntre',{datos,otras,entornos})

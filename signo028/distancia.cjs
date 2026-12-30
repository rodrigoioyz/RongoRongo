'use strict'
const {capas,clases,sitios,guardar,loc,seq}=require('./base.cjs')
const dobles=[],detalle=[],resultados=[],cortes=[]
for(const c of clases){
 const ff=[]
 for(const {a,i,t,v,id,ref,tramo} of sitios(c)){
  if(t.x===95){
   const tipo=v(-1)===28?'directo':v(-1)===27&&v(-2)===28?'con027':'resto'
   const ok=d=>!v(d)||a.slice(i+1,i+d+1).some(t=>!t.x)?'?':v(d)===1?'sí':'no'
   const dos=ok(2),cuatro=ok(4)
   const ambos=[dos,cuatro].includes('no')?'no':dos==='sí'&&cuatro==='sí'?'sí':'?'
   const f={c,ref,tipo,dos,cuatro,ambos,vecinos:tramo(-2,6)}
   ff.push(f)
   if(tipo!=='resto'||dos==='sí'||cuatro==='sí')detalle.push(f)
  }
  if(t.x===1&&v(1)&&v(2)===1){
   dobles.push({c,ref,medio:v(1),previo:v(-1)??'FIN',contexto:tramo(-3,4)})
  }
  if(t.x===73&&i===a.length-1){
   const sig=id.replace(/\d+$/,n=>String(+n+1).padStart(n.length,'0'))
   const y=capas[c].find(([k])=>k===sig)?.[1][0]
   cortes.push({c,ref,fin:t.f,otra:sig,inicio:y?.f??'?'})
  }
 }
 for(const tipo of ['directo','con027','resto']){
  const filas=ff.filter(r=>r.tipo===tipo)
  for(const k of ['dos','cuatro','ambos']){
   const n=x=>filas.filter(t=>t[k]===x).length
   resultados.push({c,tipo,criterio:k,si:n('sí'),no:n('no'),duda:n('?')})
  }
 }
}
guardar('dobles',dobles)
guardar('distancia',detalle)
guardar('posiciones',resultados)
guardar('cortes073',cortes)

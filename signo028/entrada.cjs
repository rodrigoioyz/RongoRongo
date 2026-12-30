'use strict'
const {clases,sitios,b690,guardar}=require('./base.cjs')
const ejemplos=[],tasas=[]
for(const c of clases){
 const datos=[]
 for(const {id,a,i,t,v,ref,tramo} of sitios(c)){
  const sig=a[i+1]
  // Último componente del predictor. Se pregunta por el inmediato siguiente.
  const colas=[]
  if(t.x===3&&v(-1)===306){
   colas.push('306+003 continuo')
   if(t.k>1){
    colas.push('306.003 unido')
    if(c==='T'&&a[i-1].f==='306'&&t.f==='003a')colas.push('306.003a exacto')
    ejemplos.push({c,ref,grupo:t.raw,tras:sig?.f??'FIN',contexto:tramo(-4,5),previo:+(b690(id,c)&&v(1)===28)})
   }
  }
  if(t.x===3&&t.k>1&&v(-1)&&v(-1)!==306)colas.push('otra base.003')
  if(t.k>1&&t.x&&t.x!==3&&v(-1)===306)colas.push('306.otro')
  if(t.x===3&&t.n===1)colas.push('003 suelto')
  for(const tipo of colas)datos.push({tipo,tras:v(1),previo:b690(id,c)&&v(1)===28})
 }
 for(const tipo of new Set(datos.map(d=>d.tipo))){
  for(const fuera of [false,true]){
   const d=datos.filter(t=>t.tipo===tipo&&(!fuera||!t.previo))
   const n=f=>d.filter(t=>f(t.tras)).length
   tasas.push({c,tipo,muestra:fuera?'sin B690':'todos',n:d.length,legibles:n(x=>!!x),
    aciertos028:n(x=>x===28),otros:n(x=>x&&x!==28),cero:n(x=>x===0),fin:n(x=>x===undefined)})
  }
 }
}
guardar('entrada',ejemplos)
guardar('tasas',tasas)

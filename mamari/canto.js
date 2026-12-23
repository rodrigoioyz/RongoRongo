// R060. Los datos de orientación son anotaciones visuales y bibliográficas.
// El programa no pretende extraer la orientación a partir de los números.
'use strict'
const assert=require('node:assert/strict')
const inv=require('./vecinos078.json')
const table=[
  ['I','Ca6',23,24,'arriba'],
  ['II','canto Ca6/7',null,null,'abajo'],
  ['III','Ca7',11,11,'arriba'],
  ['IV','Ca7',20,21,'arriba'],
  ['V','Ca7',30,31,'abajo'],
  ['VI','Ca8',4,8,'abajo'],
  ['VII','Ca8',12,16,'abajo'],
  ['VIII','Ca8',23,27,'abajo']
]
const rows=table.map(([id,line,d1,d2,head],index)=>{
  const edge=d1===null
  if(!edge)for(const [k,group] of [d1,d2].entries()){
    const v=inv[k].items.find(t=>t.id===line&&t.group===group)
    assert.equal(v.left[0],8)
    assert.equal(v.right[0],711)
  }
  // El canto sigue la descripción del orden material en Horley (2009, fig. 3).
  return {id,line,d1,d2,head,source:edge?'Horley 2009, fig. 3 y texto':'R058',order:edge?[8,711,78]:[8,78,711],
    relativeTo152:index<4?'antes':'después'}
})
function scores(sample){
  return Array.from({length:sample.length+1},(_,k)=>{
    const errors=sample.filter((x,j)=>x.head!==(j<k?'arriba':'abajo')).map(x=>x.id)
    return {cutAfter:k?sample[k-1].id:null,hits:sample.length-errors.length,errors}
  })
}
const results=rows.map(t=>t.id).map(id=>{
  const fits=scores(rows.filter(t=>t.id!==id)), best=Math.max(...fits.map(x=>x.hits))
  return {omit:id,best,cutAfter:fits.filter(x=>x.hits===best).map(x=>x.cutAfter)}
})
console.log(JSON.stringify({rows,all:scores(rows),withoutEdge:scores(rows.filter(t=>t.d1!==null)),omitOne:results},null,2))

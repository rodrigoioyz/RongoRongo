'use strict'
const {training,samples}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
function frames(lines){
 const found=[]
 for(const [id,w,g]of lines)for(let i=0;i+3<g.length;i++){
  if(g[i].join('.')!=='59'||g[i+1].join('.')!=='600')continue
  const tail=g.slice(i+2,i+4)
  if(tail.flat().length===2&&tail.flat().every(v=>readable(Math.abs(v)))&&g[i+2+tail.length]?.join('.')==='430')found.push([id,i+1,tail])
  if(g[i+2].length===2&&g[i+2].every(v=>readable(Math.abs(v)))&&g[i+3].join('.')==='430')found.push([id,i+1,[g[i+2]]])
 }
 return found
}
function align(d){
 const [,w]=d.find(o=>o[0]==='Br2')
 const signs=frames(d).filter(t=>t[0]==='Br2')
 // Buscar sin 39. Anclas orales en W-1 y W+3, sin elegir por el verbo.
 const loc=w.flatMap((a,j)=>a.includes(40)&&w[j-1]?.some(x=>x===55||x===66)&&w[j+3]?.includes(44)?[j]:[])
 assert.equal(signs.length,4)
 assert.equal(loc.length,signs.length)
 return loc.map((i,j)=>({G:signs[j][1]+1,tail:signs[j][2],W:i+1,hau:w[i-1].filter(x=>x===55||x===66),
  moa:i+4,tagataNext:w[i+1].includes(28),rere:w[i].includes(39)}))
}
function transfer(d,r){
 const a=samples(d,r).filter(t=>t.id!=='Br2'&&['single','joined'].includes(t.kind)&&t.context[2]?.length&&t.context[2].every(v=>readable(Math.abs(v))))
 const results=[]
 for(const [name,fn]of [['joined',g=>g.length>1],['200-379',g=>g.some(v=>v>=200&&v<380)],['208/300',g=>g.some(v=>v===208||v===300)]]){
  for(const simple of [false,true]){
   const subset=a.filter(t=>!simple||t.kind==='single')
   const parts=[true,false].map(ok=>subset.filter(t=>fn(t.context[2])===ok))
   results.push({name,simple,counts:parts.map(b=>[b.filter(t=>t.y).length,b.length]),cases:parts[0].map(t=>[t.id,t.W,t.G,t.context[2],t.y])})
  }
 }
 return results
}
console.log(JSON.stringify(training.map(d=>({all:frames(d),aligned:align(d),transfer:[0,1].map(r=>transfer(d,r))})),null,2))

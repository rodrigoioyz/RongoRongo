'use strict'
const {editions}=require('./retornoFormula')
const targets=['Cb10','Cb12']
const A=123,B=77
function run(d){
 const cases=[],oral=[]
 for(const [id,w,g] of d){
  const pairs=[]
  for(const [i,t] of w.entries())for(const [j,x]of t.entries()){
   if(x!==A&&x!==B)continue
   for(let v=i;v<=Math.min(w.length-1,i+1);v++){
    for(const [p,y] of w[v].entries()){
     if(v===i&&p<=j)continue
     if((x===A&&y===B)||(x===B&&y===A))pairs.push({start:i+1,end:v+1,order:x===A?'3.40':'40.3'})
    }
   }
  }
  if(pairs.length)oral.push({id,pairs})
  for(const [i,a] of g.entries()){
   const order=a.map(Math.abs).join('.')
   if(!['3.40','40.3'].includes(order))continue
   const k=Math.floor((i+.5)*w.length/g.length)
   const sample=w.slice(Math.max(0,k-1),k+2)
   const local=pairs.filter(t=>t.start>=k&&t.end<=k+2)
   const alignment=local.length===0?'none':new Set(local.map(t=>t.order)).size>1?'ambiguous':local[0].order===order?'match':'opposite'
   cases.push({id,G:i+1,order,W:k+1,nearA:sample.flat().includes(A),nearB:sample.flat().includes(B),local,alignment})
  }
 }
 const other=cases.filter(t=>!targets.includes(t.id))
 const stats=['3.40','40.3'].map(order=>{
  const b=other.filter(t=>t.order===order)
  return {order,n:b.length,lines:new Set(b.map(t=>t.id)).size,nearA:b.filter(t=>t.nearA).length,nearB:b.filter(t=>t.nearB).length,
   counts:Object.fromEntries(['match','opposite','ambiguous','none'].map(k=>[k,b.filter(t=>t.alignment===k).length]))}
 })
 return {stats,cases,oral}
}
console.log(JSON.stringify(editions.map(run),null,2))

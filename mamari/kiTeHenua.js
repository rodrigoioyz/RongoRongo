'use strict'
const {training}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
const stats=a=>[a.filter(t=>t.suffix).length,a.length]
function run(d,scope,code,r){
 const cases=[]
 for(const [id,w,g]of d){
  if(!scope.includes(id[0])||id==='Aa8')continue
  const targets=g.flatMap((v,j)=>{
   const env=g.slice(Math.max(j-1,0),j+2).flat().map(Math.abs)
   if(!v.map(Math.abs).includes(code)||env.some(x=>!readable(x)||[1,25,380].includes(x)))return []
   return [{G:j+1,k:Math.floor((j+.5)*w.length/g.length)}]
  })
  w.forEach((t,j)=>{
   if(!t.includes(6))return
   const candidates=targets.filter(x=>Math.abs(x.k-j)<=r).map(x=>x.G)
   cases.push({id,W:j+1,candidates,suffix:t.slice(-3).join('.')==='5.3.6'})
  })
 }
 const near=cases.filter(t=>t.candidates.length),ids=new Set(near.map(t=>t.id))
 const far=cases.filter(t=>!t.candidates.length&&ids.has(t.id))
 const byLine=[...ids].map(id=>({id,near:stats(near.filter(t=>t.id===id)),far:stats(far.filter(t=>t.id===id))}))
 return {scope,code,r,all:stats(cases),near:stats(near),far:stats(far),byLine,matches:near}
}
console.log(JSON.stringify(training.map(d=>['BC','A','E'].flatMap(s=>[11,50].flatMap(c=>[0,1].map(r=>run(d,s,c,r))))),null,2))

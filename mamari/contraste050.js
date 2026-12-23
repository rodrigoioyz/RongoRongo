'use strict'
const {editions}=require('./retornoFormula')
const base=require('./tasas011050.json')
const assert=require('node:assert/strict')
const round=x=>+x.toFixed(7)
function distribution(rows){
 const n=rows.reduce((s,t)=>s+t.G.length,0)
 const hits=rows.reduce((s,t)=>s+t.obs,0)
 const possible=rows.reduce((a,t)=>{
  const b=Array(a.length+t.G.length).fill(0n)
  for(const [i,x]of a.entries())for(const [j,y]of t.freq.entries())b[i+j]+=x*BigInt(y)
  return b
 },[1n])
 const total=possible.reduce((s,x)=>s+x)
 const mean=possible.reduce((s,x,i)=>s+i*Number(x)/Number(total),0)
 return {n,hits,lines:rows.length,expected:round(mean),excess:n?round((hits-mean)/n):null,possible,total}
}
function run(d,e,scope,r){
 const rows=[]
 for(const [id,w,g]of d){
  if(!'AC'.includes(id[0]))continue
  const keep=base[e][0].groups.filter(t=>t.id===id&&!t.reason&&t.signs.includes(50)).map(t=>t.G)
  const G=g.flatMap((a,i)=>{
   if(!a.map(Math.abs).includes(50))return []
   if(scope==='filtered'&&!keep.includes(i+1))return []
   if(scope==='solo'&&a.length!==1)return []
   return [i+1]
  })
  if(!G.length)continue
  const K=G.map(x=>Math.floor((x-.5)*w.length/g.length))
  const hits=w.map((_,s)=>K.filter(k=>{
   for(let j=Math.max(0,k-r);j<=Math.min(w.length-1,k+r);j++)if(w[(j+s)%w.length].includes(6))return true
   return false
  }).length)
  const freq=Array(G.length+1).fill(0)
  hits.forEach(x=>freq[x]++)
  rows.push({id,G,obs:hits[0],freq})
 }
 const [A,C]=['A','C'].map(x=>distribution(rows.filter(t=>t.id[0]===x)))
 assert(A.n&&C.n)
 let tail=0n
 for(const [i,x]of A.possible.entries())for(const [j,y]of C.possible.entries()){
  if((j-C.hits)*A.n>=(i-A.hits)*C.n)tail+=x*y
 }
 return {scope,r,A,C,atLeast:tail,rotations:A.total*C.total,fraction:Number(tail)/Number(A.total*C.total),rows}
}
const out=editions.map((d,e)=>['filtered','all','solo'].flatMap(scope=>[1,0].map(r=>run(d,e,scope,r))))
console.log(JSON.stringify(out,(_,v)=>typeof v==='bigint'?String(v):v,2))

'use strict'
const previous=require('./tasas011050.json')
const assert=require('node:assert/strict')
const round=x=>+x.toFixed(6)
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
function measure(d,r){
 const rows=d[0].paired.map(({id})=>{
  const eligible=d[0].groups.filter(t=>t.id===id&&!t.reason)
  const scores=[11,50].map(code=>{
   const groups=eligible.filter(t=>t.signs[0]===code)
   const hits=groups.filter(t=>t.hits.some(j=>Math.abs(j-t.W)<=r))
   return {code,h:hits.length,n:groups.length,G:groups.map(t=>t.G),matched:hits.map(t=>t.G)}
  })
  const [a,b]=scores
  return {id,scores,delta:a.h/a.n-b.h/b.n}
 })
 const summarize=lines=>{
  const diffs=lines.map(t=>t.delta)
  let ge=0
  for(let mask=0;mask<2**lines.length;mask++){
   const m=mean(diffs.map((x,i)=>mask&(1<<i)?-x:x))
   if(m>=mean(diffs)-1e-10)ge++
  }
  return {n:lines.length,mean:round(mean(diffs)),positive:diffs.filter(x=>x>0).length,negative:diffs.filter(x=>x<0).length,
   tied:diffs.filter(x=>!x).length,atLeast:ge,flips:2**lines.length}
 }
 assert(rows.every(t=>t.id.startsWith('A')))
 return {r,rows,all:summarize(rows),withoutAa2:summarize(rows.filter(t=>t.id!=='Aa2'))}
}
console.log(JSON.stringify(previous.map(d=>[1,0].map(r=>measure(d,r))),null,2))

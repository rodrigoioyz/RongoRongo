'use strict'
const {editions,readable}=require('./retornoFormula')
const codes=[11,50]
const round=x=>+x.toFixed(5)
function sample(d,r){
 const all=[]
 for(const [id,w,g]of d){
  if(['Aa8','Bv12','Ev6'].includes(id))continue
  const centers=g.flatMap((group,i)=>{
   const signs=codes.filter(x=>group.map(Math.abs).includes(x))
   if(!signs.length)return []
   const env=g.slice(Math.max(0,i-1),i+2).flat().map(Math.abs)
   const k=Math.floor((i+.5)*w.length/g.length)
   const L=Math.max(0,k-r),R=Math.min(w.length-1,k+r)
   return [{G:i+1,group,signs,k,L,R,ok:env.every(x=>readable(x)&&![1,25,380].includes(x))}]
  })
  for(const x of centers){
   const {G,group,signs,k,L,R}=x
   const blocked=centers.some(t=>t!==x&&t.L<=R&&t.R>=L)
   const reason=!x.ok?'filter':signs.length>1?'mixed':blocked?'overlap':null
   const spans=w.slice(L,R+1)
   const has=arr=>arr.some(t=>t.includes(6))
   const shifts=w.filter((_,s)=>has(spans.map((_,i)=>w[(s+L+i)%w.length]))).length
   const hits=spans.flatMap((t,i)=>t.includes(6)?[i+1+L]:[])
   all.push({id,G,group,signs,W:k+1,hits,shifts,n:w.length,reason})
  }
 }
 return all
}
function stats(a,code){
 const b=a.filter(t=>t.signs.includes(code))
 const valid=b.filter(t=>!t.reason)
 const n=valid.length,h=valid.filter(t=>t.hits.length).length,e=valid.reduce((s,t)=>s+t.shifts/t.n,0)
 return {code,total:b.length,filter:b.filter(t=>t.reason==='filter').length,mixed:b.filter(t=>t.reason==='mixed').length,overlap:b.filter(t=>t.reason==='overlap').length,n,h,expected:round(e),rate:n?round(h/n):null,delta:n?round((h-e)/n):null}
}
function run(d,r){
 const a=sample(d,r)
 const summarize=b=>codes.map(c=>stats(b,c))
 const byScope=Object.fromEntries(['BC','AE','A','B','C','E','ABCE'].map(s=>[s,summarize(a.filter(t=>s.includes(t.id[0])))]))
 const paired=[...new Set(a.map(t=>t.id))].map(id=>({id,s:summarize(a.filter(t=>t.id===id))})).filter(t=>t.s.every(x=>x.n))
 return {r,byScope,paired,groups:a}
}
const out=editions.map(d=>[1,0].map(r=>run(d,r)))
console.log(JSON.stringify(out,null,2))

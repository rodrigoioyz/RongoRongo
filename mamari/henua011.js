'use strict'
const {training,group}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
function stats(a){
 const n=a.length,hits=a.filter(t=>t.hit).length,expected=a.reduce((s,t)=>s+t.mean,0)
 return {n,hits,expected:+expected.toFixed(4),excess:+(hits-expected).toFixed(4),lines:new Set(a.map(t=>t.id)).size}
}
function run(d,r){
 const rows=[]
 for(const [id,w,g]of d){
  if(id==='Aa8')continue
  for(const [i,row]of g.entries()){
   if(!row.map(Math.abs).includes(11))continue
   const context=g.slice(Math.max(i-1,0),i+2).flat().map(Math.abs)
   const k=Math.floor((i+.5)*w.length/g.length),lo=Math.max(k-r,0),hi=Math.min(k+r+1,w.length)
   const f=j=>Array.from({length:hi-lo},(_,u)=>w[(j+u)%w.length]).some(m=>m.includes(6))
   const hit=f(lo),mean=w.filter((_,j)=>f(j)).length/w.length
   rows.push({id,G:i+1,W:k+1,row,hit,mean,blocked:context.some(v=>[1,25,380].includes(v)),gap:context.some(v=>!readable(v))})
  }
 }
 const sets=[rows,rows.filter(t=>!t.blocked),rows.filter(t=>!t.blocked&&!t.gap)].map(a=>({
  all:stats(a),simple:stats(a.filter(t=>t.row.length===1)),joined:stats(a.filter(t=>t.row.length>1)),
  byPiece:Object.fromEntries(Array.from('ABCE',p=>[p,stats(a.filter(t=>t.id[0]===p))])),
  without:Object.fromEntries(Array.from('ABCE',p=>[p,stats(a.filter(t=>t.id[0]!==p))])),
  byLine:Object.fromEntries(group(a,t=>t.id).map(([id,b])=>[id,stats(b)]))
 }))
 return {radius:r,sets,rows}
}
console.log(JSON.stringify(training.map(d=>[run(d,0),run(d,1)]),null,2))

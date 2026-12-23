'use strict'
const {training}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
function audit(lines){
 const entries=[]
 for(const [id,w,g]of lines.filter(t=>'BC'.includes(t[0][0])))for(const [j,a]of g.entries()){
  const env=g.slice(Math.max(0,j-1),j+2).flat().map(Math.abs)
  if(!a.map(Math.abs).includes(11)||env.some(x=>[1,25,380].includes(x)||!readable(x)))continue
  const k=Math.floor((j+.5)*w.length/g.length)
  const matches=w.flatMap((m,i)=>Math.abs(k-i)<=1&&m.includes(6)?[i]:[])
  const alternatives=g.flatMap((t,i)=>i!==j&&t.some(v=>[50,381,11].includes(Math.abs(v)))&&matches.some(h=>Math.abs(h-Math.floor((i+.5)*w.length/g.length))<=1)?[[i+1,t]]:[])
  const edge=j===0||j===g.length-1||k===0||k===w.length-1
  entries.push({id,G:j+1,group:a,W:k+1,edge,near:env.filter(v=>v===50||v===381),alternatives,
   matches:matches.map(i=>[i+1,w[i]]),exact:matches.includes(k)})
 }
 const sets=['Bv5','Bv6'].map(omit=>{
  const pool=entries.filter(t=>t.id!==omit&&!t.edge&&!t.near.length&&!t.alternatives.length)
  return {omit,n:pool.length,exact:pool.filter(t=>t.exact).length,hits:pool.filter(t=>t.matches.length).length,
   lines:[...new Set(pool.filter(t=>t.matches.length).map(t=>t.id))]}
 })
 return {entries,sets}
}
console.log(JSON.stringify(training.map(audit),null,2))

'use strict'
const {editions,readable}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
const other=[430,630,405,605,402,602,409,609,607,633,680,401,431,631]
const excluded=['Gr2','Ga2','Kr3','Ka3','Hv12','Hb12','Ra5','Rb6','Bv12','Ev6']
const training=editions.map(d=>d.filter(([id])=>!excluded.includes(id)))
assert.deepEqual(...training.map(d=>d.map(([id,w])=>[id,w])))
function category(row){
 const g=row.map(Math.abs)
 if(!g.length||!g.every(readable))return 'gap'
 if(g.includes(600))return g.length===1?'single':'joined'
 if(g.includes(400))return '400'
 if(g.includes(660))return '660'
 return g.some(x=>other.includes(x))?'others':'rest'
}
function samples(lines,r=0){
 const out=[]
 for(const [id,w,g] of lines)for(const [j,m] of w.entries()){
  if(!m.includes(40))continue
  const c=Math.floor((j+.5)*g.length/w.length)
  const k=(r?[c,c-1,c+1].find(i=>g[i]?.some(t=>Math.abs(t)===600)):c)??c
  out.push({id,W:j+1,center:c+1,G:k+1,kind:category(g[k]),context:[g[k-1]??null,g[k],g[k+1]??null],
   y:+m.includes(39),near:+w.slice(Math.max(j-1,0),j+2).some(t=>t.includes(39))})
 }
 return out
}
const group=(a,f)=>[...new Set(a.map(f))].map(x=>[x,a.filter(t=>f(t)===x)])
function summary(rows){
 const counts=a=>[a.filter(t=>t.y).length,a.length,a.filter(t=>t.near).length,new Set(a.map(o=>o.id+':'+o.G)).size]
 return Object.fromEntries(group(rows,t=>t.kind).map(([k,a])=>[k,{all:counts(a),by:Object.fromEntries(group(a,t=>t.id[0]).map(([p,b])=>[p,counts(b)]))}]))
}
function inventory(lines){
 const w=lines.flatMap(t=>t[1])
 const withBoth=w.filter(m=>m.includes(39)&&m.includes(40))
 return {lines:lines.length,segments:w.length,manu:w.filter(m=>m.includes(40)).length,rere:w.filter(m=>m.includes(39)).length,
 both:withBoth.length,manuRere:withBoth.filter(m=>m.some((v,i)=>v===40&&m[i+1]===39)).length,
 rereManu:withBoth.filter(m=>m.some((v,i)=>v===39&&m[i+1]===40)).length,
 withoutManu:lines.flatMap(([id,w])=>w.flatMap((m,i)=>m.includes(39)&&!m.includes(40)?[[id,i+1]]:[]))}
}
module.exports={training,samples,group,category,other,excluded}
if(require.main===module){
 const results=training.map(d=>[0,1].map(r=>{
  const a=samples(d,r)
  return {radius:r,summary:summary(a),rows:a.map(t=>[t.id,t.W,t.center,t.G,t.kind,t.context,t.y,t.near])}
 }))
 console.log(JSON.stringify({inventory:inventory(training[0]),fields:'line W center G class context rere plusMinusOne',results}))
}

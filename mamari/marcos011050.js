'use strict'
const {D1,D2,flatten,readable}=require('./retornoFormula')
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const targets=[11,50]
function scan(lines,r,oral){
 const rows=lines.filter(([id])=>'ABCE'.includes(id[0])===oral)
 const contexts=new Map(),counts={11:0,50:0},eligible={11:0,50:0}
 for(const [id,g]of rows){
  const a=flatten(g)
  for(const [i,{v,g:G}] of a.entries()){
   if(!targets.includes(v))continue
   counts[v]++
   if(i<r||i+r>=a.length)continue
   const window=a.slice(i-r,i+r+1)
   if(!window.every(t=>readable(t.v)))continue
   eligible[v]++
   const key=window.map((t,j)=>j===r?'_':String(t.v).padStart(3,'0')).join(' ')
   const cuts=window.slice(1).map(t=>+t.start).join('')
   if(!contexts.has(key))contexts.set(key,[])
   contexts.get(key).push({id,G,i:i+1,v,cuts,free:g[G-1].length===1,family:family(id)})
  }
 }
 const repeated={},shared=[],qualified=[]
 for(const v of targets){
  const sets=[...contexts.values()].map(a=>a.filter(t=>t.v===v))
  repeated[v]={distinct:sets.filter(a=>a.length).length,again:sets.filter(a=>a.length>=2).length,
   across:sets.filter(a=>new Set(a.map(t=>t.family)).size>=2).length}
 }
 for(const [key,locations]of contexts){
  if(new Set(locations.map(t=>t.v)).size<2)continue
  const pairs=locations.filter(t=>t.v===11).flatMap(x=>locations.filter(t=>t.v===50).map(y=>[x,y]))
  const same=pairs.filter(([x,y])=>x.cuts===y.cuts)
  const across=same.filter(([x,y])=>x.family!==y.family)
  for(const [x] of across)qualified.push(key+'|'+x.cuts)
  shared.push({key,same:!!same.length,bothFree:same.some(([x,y])=>x.free&&y.free),across:!!across.length,locations})
 }
 return {oral,r,lines:rows.length,counts,eligible,repeated,shared,qualified:[...new Set(qualified)]}
}
const output=[false,true].flatMap(oral=>[2,1].map(r=>{
 const editions=[D1,D2].map(d=>scan(d,r,oral))
 const common=editions[0].qualified.filter(k=>editions[1].qualified.includes(k))
 return {oral,r,editions,common}
}))
console.log(JSON.stringify(output,null,2))

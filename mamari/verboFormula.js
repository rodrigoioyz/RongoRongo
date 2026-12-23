'use strict'
const {editions,readable}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
function windows(lines,len,gaps){
 const rows=[]
 for(const [id,w,g]of lines){
  if(['Bv12','Ev6'].includes(id))continue
  for(let i=0;i+len<=g.length;i++){
   const codes=g.slice(i,i+len).flat().map(Math.abs)
   if(!codes.length||codes.filter(c=>!readable(c)).length>gaps)continue
   const kind=(codes.includes(522)?'a':'')+(codes.includes(700)?'b':'')
   if(!kind)continue
   const j=Math.max(0,Math.min(w.length-5,Math.floor((i+len/2)*w.length/g.length)-2))
   assert.ok(w.length>=5)
   rows.push({id,group:i+1,kind,first:j+1})
  }
 }
 return rows
}
function assess(lines,len,gaps=0){
 const set=windows(lines,len,gaps)
 const words=new Map(lines.map(([id,w])=>[id,w]))
 const used=new Set(set.filter(r=>r.kind==='ab').map(r=>r.id[0]))
 const evidence=set.filter(r=>used.has(r.id[0])).map(r=>({...r,hit:words.get(r.id).slice(r.first-1,r.first+4).some(t=>t.includes(239))}))
 const summary=[]
 for(const t of used){
  const pool=evidence.filter(r=>r.id[0]===t)
  const s={tablet:t}
  for(const key of ['ab','a','b']){
   const rows=pool.filter(r=>r.kind===key)
   s[key]={windows:rows.length,lines:new Set(rows.map(r=>r.id)).size,hits:rows.filter(r=>r.hit).length,hitLines:[...new Set(rows.filter(r=>r.hit).map(r=>r.id))]}
  }
  summary.push(s)
 }
 return {len,gaps,summary,evidence}
}
console.log(JSON.stringify(editions.map(lines=>[assess(lines,2),assess(lines,5),assess(lines,5,1)]),null,2))

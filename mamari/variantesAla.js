'use strict'
const {D1,D2,editions}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
function audit(d){
 const out=[]
 for(const line of d){
  const id=line[0],g=line.at(-1),w=line.length===3?line[1]:null
  for(const [j,a]of g.entries()){
   const key=a.map(Math.abs).find(v=>[527,737].includes(v))
   const variant=id==='Aa8'&&a.join('.')==='10.7.734'
   if(!key&&!variant)continue
   const rec={id,G:j+1,context:g.slice(j-1,j+2),variant}
   if(w){
    const k=Math.floor((j+.5)*w.length/g.length)
    const target=key===527?48:148
    const at=f=>w.flatMap((m,i)=>f(m)?[i+1]:[])
    const dist=at(m=>m.includes(39)).map(i=>i-k-1).sort((x,y)=>Math.abs(x)-Math.abs(y))
    Object.assign(rec,{W:k+1,rereOffset:dist[0]??null,subject:at(m=>m.includes(target)),joint:at(m=>m.includes(target)&&m.includes(39))})
   }
   out.push(rec)
  }
 }
 return out
}
const result=editions.map((lines,i)=>{
 const voice=audit(lines),graphic=audit([D1,D2][i])
 assert.equal(voice.filter(t=>t.variant).length,1)
 const totals=[false,true].map(expand=>{
  const rows=voice.filter(t=>expand||!t.variant)
  return {expand,n:rows.length,near:rows.filter(t=>t.rereOffset!==null&&Math.abs(t.rereOffset)<=1).length,joint:rows.filter(t=>t.joint.length).length}
 })
 return {graphic,voice,totals}
})
console.log(JSON.stringify(result,null,2))

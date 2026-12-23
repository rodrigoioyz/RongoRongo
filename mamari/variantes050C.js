'use strict'
const {editions}=require('./retornoFormula')
const assert=require('node:assert/strict')
// https://kohaumotu.org/rongorongo_org/translit/mamari.html
// Códigos de los grupos con 050 según el orden de aparición en cada renglón.
const forms={Ca1:['050.010.037','370.050V'],Ca3:['050.010'],Ca12:['050'],Cb10:['003.050'],Cb12:['003.050'],Cb13:['050V']}
function run(d){
 const rows=[]
 for(const [id,w,g]of d.filter(t=>t[0][0]==='C')){
  const positions=g.flatMap((group,i)=>group.map(Math.abs).includes(50)?[i]:[])
  assert.equal(positions.length,forms[id]?.length??0,id)
  for(const [j,i]of positions.entries()){
   const form=forms[id][j],k=Math.floor((i+.5)*w.length/g.length)
   assert.deepEqual(g[i].map(Math.abs),form.replace('V','').split('.').map(Number))
   const offsets=[-1,0,1].filter(v=>w[k+v]?.includes(6))
   rows.push({id,G:i+1,form,W:k+1,offsets})
  }
 }
 const summary=['050','050V'].map(tag=>{
  const a=rows.filter(t=>t.form.split('.').includes(tag))
  return {tag,n:a.length,center:a.filter(t=>t.offsets.includes(0)).length,near:a.filter(t=>t.offsets.length).length,isolated:a.filter(t=>t.form===tag).length}
 })
 assert.equal(rows.length,7)
 return {summary,rows}
}
console.log(JSON.stringify(editions.map(run),null,2))

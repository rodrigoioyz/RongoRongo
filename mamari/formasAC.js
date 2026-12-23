'use strict'
const {editions}=require('./retornoFormula')
const assert=require('node:assert/strict')
const C=require('./variantes050C.json')
// Grupos que llevan el componente en la transliteración de Tahua.
// Se omite el asterisco final de línea en Ab6. Aa2 omite ceros iniciales.
const A={Aa2:['50'],Aa5:['050V'],Aa6:['074x.050.010','050t'],Aa8:['050.010','380.050','050'],
 Ab3:['050.003a','050.003a','448.050t','447f.050t.044b.003a'],Ab5:['003a.050','050.003a'],Ab6:['050','050'],Ab7:['050f'],Ab8:['050f']}
function audit(d,e){
 const rows=[]
 for(const [id,w,g]of d.filter(t=>'AC'.includes(t[0][0]))){
  const forms=id[0]==='A'?A[id]??[]:C[e].rows.filter(t=>t.id===id).map(t=>t.form)
  const ix=g.flatMap((a,i)=>a.map(Math.abs).includes(50)?[i]:[])
  assert.equal(forms.length,ix.length,id)
  for(const [j,i]of ix.entries()){
   const form=forms[j],components=form.split('.')
   const tags=components.filter(x=>/^0?50[Vtf]?$/.test(x))
   assert.equal(tags.length,1,id)
   const tag=tags[0]==='50'?'050':tags[0]
   const k=Math.floor((i+.5)*w.length/g.length)
   const offsets=[-1,0,1].filter(x=>w[k+x]?.includes(6))
   const same=components.map(x=>parseInt(x,10)).join('.')===g[i].map(Math.abs).join('.')
   rows.push({id,form,tag,isolated:components.length===1,same,G:i+1,group:g[i],W:k+1,offsets})
  }
 }
 function count(a){
  const hit=a.filter(t=>t.offsets.length)
  const used=new Set()
  let matched=0
  for(const t of hit){
   const key=t.offsets.map(x=>t.id+'@'+(t.W+x)).find(x=>!used.has(x))
   if(key){used.add(key);matched++}
  }
  return {n:a.length,center:a.filter(t=>t.offsets.includes(0)).length,near:hit.length,matched}
 }
 const summary=['A','C'].flatMap(piece=>['050','050V','050t','050f'].map(tag=>{
  const b=rows.filter(t=>t.id[0]===piece&&t.tag===tag)
  return {piece,tag,all:count(b),same:count(b.filter(t=>t.same)),isolated:count(b.filter(t=>t.isolated))}
 }))
 assert.equal(rows.length,24)
 return {rows,summary}
}
console.log(JSON.stringify(editions.map(audit),null,2))

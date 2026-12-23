'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const known=[['Bv12','Ev6','Gr2','Kr3','Hv12','Ra5'],['Bb12','Eb6','Ga2','Ka3','Hb12','Rb6']]
const templates=[600,400].map(x=>[4,522,700,x,59])
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
function measure(lines,k){
 const records=known[k].map(id=>{
  const g=lines.find(t=>t[0]===id)[1]
  const v=g.flatMap((row,j)=>row.map(x=>({j,x})))
  const hits=v.flatMap((_,i)=>templates.some(t=>same(t,v.slice(i,i+5).map(p=>Math.abs(p.x))))?[i]:[])
  assert.equal(hits.length,1)
  const i=hits[0],j=v[i].j,h=v[i+4].j
  const components=v.map(p=>p.x)
  return {id,first:i+1,group:j+1,core:g.slice(j,h+1),left:components.slice(0,i).reverse(),right:components.slice(i+5),
    leftG:g.slice(0,j).reverse(),rightG:g.slice(h+1),edges:[v[i-1]?.j===j,v[i+5]?.j===h]}
 })
 function common(a,b){
  const match=[]
  for(let i=0;i<Math.min(a.length,b.length);i++){
   const x=[a[i]].flat(),y=[b[i]].flat()
   if(!same(x,y)||!x.map(Math.abs).every(readable))break
   match.push(a[i])
  }
  return match
 }
 const pairs=[]
 for(const [j,a] of records.entries())for(const b of records.slice(j+1)){
  const sides=Object.fromEntries(['left','right','leftG','rightG'].map(k=>[k,common(a[k],b[k])]))
  pairs.push({ids:[a.id,b.id],...sides})
 }
 return {records:records.map(({id,first,group,core,edges,left,right})=>({id,first,group,core,edges,before:left.slice(0,9).reverse(),after:right.slice(0,9)})),pairs}
}
console.log(JSON.stringify([D1,D2].map(measure),null,2))

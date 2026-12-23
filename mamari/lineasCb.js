'use strict'
const {editions}=require('./retornoFormula')
const assert=require('node:assert/strict')
// Commission Rongorongo, https://kohaumotu.org/rongorongo_org/translit/mamari.html
const forms={"Cb10":["480.002","483","002","480","002","665","667","107","059f.006","059f.008","059f.003.001","391.071","010.002","052x.066","004","760","006.010","003.305","004.600","003.040","003.050","095"],"Cb12":["095:060","053","700","001.062","003.070","060","460","247","005.244","730.069","003.215","004.400","040.003","003.050","670.003","099","007","067","022f","022","700","020","037.086","522f","000!"]}
const lines=Object.entries(forms).map(([id,published])=>{
 const versions=editions.map(d=>d.find(x=>x[0]===id))
 assert.deepEqual(versions[0][1],versions[1][1])
 const w=versions[0][1]
 const graphic=published.map((label,i)=>{
  const components=label.split(/[.:]/).map(t=>parseInt(t,10))
  const [D1,D2]=versions.map(t=>t[2][i])
  assert.deepEqual(components,D1)
  assert.deepEqual(id==='Cb12'&&i===0?[...components].reverse():components,D2)
  return {G:i+1,label,components,D1,D2}
 })
 assert(versions.every(t=>t[2].length===published.length))
 const graphicStart=graphic.findIndex(t=>['004.600','004.400'].includes(t.label))
 const start=w.findIndex(t=>t.join('.')==='40.39')
 assert(start>0&&graphicStart>=0)
 const window=w.slice(start-1,start+4).map((t,j)=>({W:start+j,indices:t}))
 return {id,groups:graphic.length,knownComponents:graphic.flatMap(t=>t.components).filter(Boolean).length,
  oralLength:w.length,graphic,graphicStart:graphicStart+1,window}
})
console.log(JSON.stringify(lines,null,2))

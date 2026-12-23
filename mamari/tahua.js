// R049. Posiciones de ambos extremos con respecto al centro de un par oral.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const rows=O.flatMap((o,k)=>['Aa3','Aa4','Aa5'].map((id,l)=>{
 const [,W,G]=o.find(t=>t[0]===id)
 const w=[55,57,70][l]
 assert.ok(W[w-1].includes(91)&&W[w].includes(169))
 const a=G.flatMap((g,i)=>g.map(x=>({x,i})))
 const c=i=>(i+.5)/G.length
 const pairs=a.flatMap(({x,i},p)=>x===670?[1,2,3].flatMap(d=>{
   if(a[p+d]?.x!==711||a.slice(p+1,p+d).some(t=>!t.x))return []
   return [{desde:i+1,hasta:a[p+d].i+1,centro:(c(i)+c(a[p+d].i))/2}]
 }):[])
 function test(j){
   const near=v=>Math.abs(v-j/W.length)<=.08+1e-12
   return {par:pairs.some(t=>near(t.centro)),g670:G.some((z,i)=>near(c(i))&&z.includes(670)),
     g711:G.some((z,i)=>near(c(i))&&z.includes(711))}
 }
 const controls=Array.from({length:W.length-1},(_,j)=>test(j+1))
 const near=G.flatMap((z,i)=>Math.abs(c(i)-w/W.length)<=.08+1e-12?[[i+1,z]]:[])
 return {edicion:'D'+(k+1),id,w:[w,w+1],nW:W.length,nG:G.length,prueba:test(w),
   control:Object.fromEntries(Object.keys(test(w)).map(f=>[f,[controls.filter(t=>t[f]).length,controls.length]])),
   paresEnLinea:pairs,gruposCercanos:near}
}))
console.log(JSON.stringify(rows,null,2))

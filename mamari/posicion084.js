// R077. Comparación por línea y por orden de recitación.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,[d1,d2]]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const rows=[],excluded=[]
function positions([id,W,G],code){
 const values=[],total=G.flat().length
 let offset=0
 for(const [j,g] of G.entries()){
   if(g.includes(code)&&!g.includes(code===56?84:56)){
     assert.equal(g.filter(x=>x===code).length,1)
     const i=offset+g.indexOf(code)
     values.push({group:j+1,component:i+1,byGroup:1+Math.floor((j+.5)*W.length/G.length),
       byComponent:1+Math.floor((i+.5)*W.length/total)})
   }
   offset+=g.length
 }
 return values
}
for(const a of d1){
 const [id,W]=a,b=d2.find(x=>x[0]===id)
 assert.deepEqual(W,b[1])
 const speech=W.flatMap((w,j)=>w.includes(28)?[j+1]:[])
 for(const code of [56,84]){
   const x=positions(a,code),y=positions(b,code)
   if(x.length!==y.length){excluded.push({id,code,counts:[x.length,y.length]});continue}
   for(let j=0;j<x.length;j++){
     const centers=[x[j],y[j]],row={id,code,ordinal:j+1,centers}
     for(const mode of ['byGroup','byComponent']){
       const p=centers.map(c=>c[mode])
       const offsets=p.map(c=>speech.filter(i=>Math.abs(i-c)<=1).map(i=>i-c))
       const shared=speech.filter(i=>p.every(c=>Math.abs(c-i)<=1))
       row[mode]={offsets,shared,exact:shared.some(i=>p.every(c=>i===c))}
     }
     rows.push(row)
   }
 }
}
const summary=['byGroup','byComponent'].flatMap(mode=>[56,84].map(code=>{
 const all=rows.filter(t=>t.code===code),shared=all.filter(t=>t[mode].shared.length)
 return {mode,code,n:all.length,both:shared.length,exact:shared.filter(t=>t[mode].exact).length,
   lines:shared.map(t=>t.id),tablets:[...new Set(shared.map(t=>t.id[0]))].sort()}
}))
console.log(JSON.stringify({summary,excluded,rows},null,1))

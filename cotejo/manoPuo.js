'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B570. Palabra individual, sin elegir su acompañante.
// A.5 y A.6 entre 200 y 599. Excluidos 379 con componente separado, 436?, 506a y 582b.
const fuera=[206,226,236,246,266,276,286,296,306,326,346,366,376,386,396,406,446,456,476,507,526,528,536,566,576,586,596]
const bifurcada=[204,224,244,274,284,294,304,324,344,374,384,404,464,504,514,524,529,547,574]
const pruebas={
 A5:x=>fuera.includes(x),A6:x=>bifurcada.includes(x),A5sin500:x=>x<500&&fuera.includes(x),
 A6sin500:x=>x<500&&bifurcada.includes(x),manoSuelta:x=>[6,64].includes(x),simple69:x=>x===69,
 cabeza:x=>x>=500&&x<600,otras500:x=>x>=500&&x<600&&![...fuera,...bifurcada].includes(x)
}
function medir(o){
 const L=capa(o),puo=[]
 const totales=Object.fromEntries(Object.keys(pruebas).map(k=>[k,{G:0,W:0,centro:0,uno:0,GconW:0}]))
 for(const {id,g,filas:f} of L){
  const grupos=Object.fromEntries(Object.entries(pruebas).map(([k,p])=>[k,g.flatMap((s,i)=>s.some(p)?[i]:[])]))
  for(const [k,js] of Object.entries(grupos)){
   totales[k].G+=js.length
   totales[k].GconW+=js.filter(i=>{
    const w=Math.floor((i+.5)*f.length/g.length)
    return f.some((t,j)=>Math.abs(j-w)<=1&&t.voz.includes(196))
   }).length
  }
  for(const [j,t] of f.entries()){
   const z=Math.floor((j+.5)*g.length/f.length)
   const marcas={}
   for(const [k,js] of Object.entries(grupos)){
    const cerca=js.filter(i=>Math.abs(i-z)<=1)
    if(cerca.length){
     totales[k].W++
     if(t.voz.includes(196)){
      totales[k].uno++
      totales[k].centro+=Number(cerca.includes(z))
      marcas[k]=cerca.map(i=>[i+1,g[i]])
     }
    }
   }
   if(t.voz.includes(196))puo.push({id,W:t.W,centro:z+1,voz:t.voz,marcas})
  }
 }
 const grafia=[],voz=[]
 for(const {id,g,filas:f} of L){
  g.forEach((t,i)=>{
   if(t.includes(7)&&[1,16,209].every((v,q)=>g[i+2+q]?.includes(v)))
    grafia.push({id,G:i+2,tramo:g.slice(i,i+7)})
  })
  f.forEach((t,i)=>{
   if(t.voz.includes(194)&&[6,45,345].every((v,q)=>f[i+2+q]?.voz.includes(v)))
    voz.push({id,W:f[i+1].W,tramo:f.slice(i,i+7)})
  })
 }
 return {totales,puo,grafia,voz}
}
salida('manoPuo',{hash,fuera,bifurcada,datos:O.map(medir)})

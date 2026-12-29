'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const fish=a=>a.filter(x=>x===711).length
function analizar(mat,k){
 const grupos=mat.flatMap(([id,g])=>g.flatMap((a,i)=>fish(a)>0?[{id,G:i+1,a}]:[]))
 const lineas=capa(O[k]),voz=[]
 const dobles=[],frases=[]
 for(const {id,g,filas:f} of lineas){
  for(const [i,a] of g.entries()){
   if(!fish(a))continue
   const j=Math.floor((i+.5)*f.length/g.length), W=f[j].W
   const registro={id,G:i+1,a,W,voz:f[j].voz}
   voz.push(registro)
   if(fish(a)>1)dobles.push(registro)
  }
  for(const [j,t] of f.entries()){
   if(!t.voz.includes(169)||!t.voz.includes(434))continue
   const i=Math.floor((j+.5)*g.length/f.length)
   frases.push({id,W:t.W,voz:t.voz,G:i+1,a:g[i],persona:t.voz.includes(28)})
  }
 }
 return {grupos:grupos.length,especiales:grupos.filter(t=>fish(t.a)>1||t.a.includes(324)),voz,dobles,frases}
}
salida('pecesSerieHP',{hash,datos:M.map(analizar)})

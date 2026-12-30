'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// El hueco entre mea y te admite cualquier palabra, sin adivinar
// la normalizacion de la particula. No se pasa de una linea a otra.
function medir(o){
 const L=capa(o),casos=[]
 for(const {id,g,filas:f} of L){
  const a=f.flatMap((t,j)=>t.voz.map(x=>({x,W:t.W,j})))
  for(const [i,t] of a.entries()){
   if(t.x!==41)continue
   const previa=a[i-1]?.x??null
   const despues=a.slice(i+1,i+5).map(v=>v.x)
   const marco=[74,33].includes(previa)&&despues[1]===3
   const pos=Math.floor((t.j+.5)*g.length/f.length)
   casos.push({id,W:t.W,previa,despues,marco,ika:despues.includes(169),G:pos+1,grupo:g[pos]})
  }
 }
 const r=L.find(t=>t.id==='Aa5')
 const i=r.g.findIndex(a=>a.join('.')==='11.10')
 assert.ok(i>=0)
 return {n:casos.length,marcos:casos.filter(t=>t.marco),conIka:casos.filter(t=>t.ika),inicio:casos.filter(t=>[74,33,16].includes(t.previa)),
  Aa5:{G:i+1,mea:r.filas.filter(t=>t.voz.includes(41)).map(t=>t.W),zona:r.filas.filter(t=>t.W>=44&&t.W<=47)},casos}
}
salida('meaSerieHP',{hash,datos:O.map(medir)})

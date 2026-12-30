'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B468. Conservar las variantes de B466 y separar una denominacion de 010 de la de su base.
const T=JSON.parse(require('./base.js').leer('tablets.json'))
const letras=require('./fraseCierre.json').datos[0].objetivos.filter(t=>t.literal).map(({id,W,cand})=>{
 const G=cand[0].puesto
 return {id,W,G,forma:T.A[id].split('-')[G-1]}
})
function analizar(o){
 const l=capa(o),casos=[],dobleVoz=[]
 for(const {id,g,filas:f} of l){
  const G=g.flatMap((x,k)=>x.includes(67)&&x.includes(10)?[{G:k+1,x}]:[])
  const V=f.filter(t=>t.voz.includes(157))
  const juntos=V.filter(t=>t.voz.some(c=>[110,176].includes(c)))
  if(G.length)casos.push({id,G,V,juntos})
  if(juntos.length)dobleVoz.push({id,juntos,G})
 }
 const {g,filas:f}=l.find(t=>t.id==='Cb13')
 return {casos,dobleVoz,finalCb13:{G:g.slice(-5),W:f.slice(-4)}}
}
salida('niuCierre',{hash,letras,datos:O.map(analizar)})

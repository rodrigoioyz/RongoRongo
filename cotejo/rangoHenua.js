'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const referencias=require('./referencias.json')
assert.equal(referencias.hash,hash)
function medir(o,tabla,x){
 const m=capa(o)
 const q=tabla.resultados.find(t=>t.x===x&&t.umbral===.6)
 const lista=q.sitios.filter(t=>t.motivo==='ok').map(t=>{
  const l=m.find(a=>a.id===t.id)
  const busca=w=>l.filas.find(r=>r.W===w).voz
  const v=busca(t.W)
  assert.equal(v.join('.'),t.voz)
  const de=[...new Set(t.refs.map(r=>r.op).filter(w=>w!==null))].map(busca)
  assert.ok(de.length)
  return {id:t.id,v,de}
 })
 function rango(casos){
  const codigos=[...new Set(casos.flatMap(t=>[...t.v,...t.de.flat()]))]
  const valores=codigos.map(c=>{
   const con=casos.filter(t=>t.v.includes(c)).length
   const contra=casos.reduce((z,t)=>z+t.de.filter(v=>v.includes(c)).length/t.de.length,0)
   return {c,con,contra,saldo:con-contra}
  }).sort((a,b)=>b.saldo-a.saldo||a.c-b.c)
  return {n:casos.length,tipos:valores.length,primeros:valores.slice(0,5),
    te:valores.find(v=>v.c===3),henua:valores.find(v=>v.c===6)||{c:6,con:0,contra:0,saldo:0},
    mencionesSinTe:casos.filter(t=>t.v.includes(6)&&!t.v.includes(3)).length}
 }
 assert.equal(rango(lista).henua.con,q.total.h)
 assert.equal(rango(lista).henua.contra,q.total.opuestos)
 return {x,todas:rango(lista),sinFrasesExactas:rango(lista.filter(t=>![t.v,...t.de].some(v=>v.join('.')==='3.6'))),
  sinPieza:[...'ABCE'].map(k=>({k,...rango(lista.filter(t=>t.id[0]!==k))}))}
}
salida('rangoHenua',{hash,datos:O.map((o,d)=>[1,200].map(x=>medir(o,referencias.datos[d],x)))})

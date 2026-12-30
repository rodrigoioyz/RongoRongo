'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B455. Buscar tres formas por separado y mantener la frontera entre segmentos.
const formas=[411,370,390]
function cotejar(o){
 const l=capa(o)
 assert.equal(l.length,83)
 const casos=l.flatMap(({id,filas,g})=>filas.flatMap(({voz,W},j)=>{
  const sig=filas[j+1]?.voz??[]
  return voz.flatMap((c,k)=>{
   if(!formas.includes(c))return []
   const mismo=voz.slice(k+1).includes(6),siguiente=sig.includes(6)
   return [{id,W,c,k:k+1,voz,sig,mismo,siguiente,
    doble:g.some(a=>a.join('.')==='200.200.11'),rayado:g.some(a=>a.includes(11))}]
  })
 }))
 const ventanas=[['Aa1',4,4,4,7],['Aa5',1,'200.200.11',2],['Ab4','300.460.4','487.4',756,'4.4'],['Ev7',1,1,'79.10','79.10']].map(([id,...patron])=>{
  const {g}=l.find(t=>t.id===id)
  const inicio=g.flatMap((a,i)=>patron.every((x,k)=>String(x)===g[i+k]?.join('.'))?[i+1]:[])
  assert.equal(inicio.length,1)
  return {id,grupos:g.length,inicio:inicio[0],patron}
 })
 const cercanos=casos.filter(t=>t.mismo||t.siguiente)
 assert.deepEqual(cercanos.map(t=>t.id+t.W).sort(),['Aa158','Aa537','Ev71'])
 return {ventanas,porForma:formas.map(c=>[c,casos.filter(t=>t.c===c).length]),cercanos,casos}
}
salida('piriDoble',{hash,datos:O.map(cotejar)})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B452. Se distingue la cantidad de 200 de la presencia adicional de 205.
// El programa inspecciona toda linea con mas de un 200 consecutivo en componentes.
// Los ejemplos de Mamari son retrospectivos y no se estiman probabilidades.
function medir(o){
 const m=capa(o),rachas=[],controles=[]
 for(const {id,g,filas:f}of m){
  const info=f.filter(w=>w.voz.some(x=>[104,245,390,668].includes(x)))
  if(info.length)controles.push({id,info,doble:g.some(a=>a.join('.')==='200.200.11')})
  const linea=g.flatMap((a,i)=>a.map((x,j)=>({x,i,j})))
  for(const [i,c]of linea.entries()){
   if(c.x!==200||linea[i-1]?.x===200||linea[i+1]?.x!==200)continue
   let b=i+2
   while(linea[b]?.x===200)b++
   const h=linea[b-1]
   const num=f.filter(w=>w.voz.some(x=>[8,345,336,348].includes(x)))
   const desde=Math.max(0,c.i-2),hasta=h.i+3
   rachas.push({id,G:c.i+1,ultimo:h.i+1,n:b-i,parte:c.j+1,grupo:g[c.i],siguiente:linea[b]?.x,
    grupos:g.slice(desde,hasta),num,personas:info.filter(w=>w.voz.includes(104)||w.voz.includes(245))})
  }
 }
 function muestra(id,inicio,fin,desde,hasta){
  const {g,filas:f}=m.find(t=>t.id===id)
  return {id,inicio,grupos:g.slice(inicio-1,fin),desde,voz:f.slice(desde-1,hasta),ng:g.length,nw:f.length}
 }
 const casos=[muestra('Aa5',1,4,1,4),muestra('Ca4',4,12,5,14),muestra('Ca9',24,27,22,26),
  muestra('Ca13',8,13,8,13),muestra('Bv1',10,16,10,18)]
 const a=m.find(t=>t.id==='Aa5')
 assert.deepEqual(a.g.slice(0,3),[[745],[745],[1]])
 assert.deepEqual(a.filas[0].voz,[345,245])
 const repetido=controles.flatMap(t=>t.info.filter(w=>w.voz.includes(390)).map(w=>[t.id,w.W,t.doble]))
 const hakaariki=controles.flatMap(t=>t.info.filter(w=>w.voz.includes(668)).map(w=>[t.id,w.W]))
 const conDos=m.flatMap(t=>t.filas.filter(w=>w.voz.some(x=>[104,245].includes(x))&&w.voz.some(x=>[8,345].includes(x))).map(w=>[t.id,w.W]))
 const conTres=m.flatMap(t=>t.filas.filter(w=>w.voz.some(x=>[104,245].includes(x))&&w.voz.some(x=>[336,348].includes(x))).map(w=>[t.id,w.W]))
 return {rachas,casos,repetido,hakaariki,conDos,conTres,controles}
}
salida('personasDoble',{hash,datos:O.map(medir)})

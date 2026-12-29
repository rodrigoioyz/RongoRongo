// B384. Usa el CSV privado de R198. Se publican coordenadas y recuentos.
'use strict'
const assert=require('node:assert/strict')
const {cargar,palabras,huella}=require('../serie022/listas.js')
const r=cargar(process.argv[2]),map=new Map(),repetidos=[]
for(const id of new Set(r.map(x=>x[0]))){
 const firma=JSON.stringify(r.filter(y=>y[0]===id).map(y=>y.slice(3,7)))
 if(map.has(firma))repetidos.push(id)
 else map.set(firma,id)
}
assert.equal(map.size,94)
const filas=r.filter(t=>!repetidos.includes(t[0])&&t[3]&&t[4])

const palabrasDeInteres=['rave','tere','hia','terehia','ravehia','henua','tagata','tangata']
const bases=['haga','hanga','anga']
const recuento=Object.fromEntries([...bases,...palabrasDeInteres].map(w=>[w,0]))
const casos=[],ejemplos=[]
for(const [id,,,linea,rap,,,fila] of filas){
 const t=palabras(rap)
 for(const i of t.keys()){
  const w=t[i],donde=[id,linea,+fila,i+1]
  if(bases.includes(w)||palabrasDeInteres.includes(w))recuento[w]=(recuento[w]||0)+1
  if(!bases.includes(w))continue
  const o=t[i+1]==='o',j=o?i+2:i+1
  const sigue=t[j]
  if(['tere','rave','terehia','ravehia'].includes(sigue)){
   casos.push({donde,w,o,sigue,hia:t[j+1]==='hia'})
  }
  if(['haga','hanga'].includes(w))ejemplos.push({donde,w,o})
 }
}
const datos={huella,tablas:map.size,filas:filas.length,recuento,casos,ejemplos}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./hagaHistorica.json'))
 console.log('OK hagaHistorica')
}else console.log(JSON.stringify(datos))

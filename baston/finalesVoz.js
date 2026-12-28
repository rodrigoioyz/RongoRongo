// B131. node baston/finalesVoz.js [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const q=require('./puenteVoz.json')
assert.equal(hashM,q.hashM)
const quitar=[0,2,3,5,7,13,16,33,83]
const datos=['430 002','400 002'].map(cadena=>{
 const contextos=q.D1.grupos.YZ.casos.filter(t=>t.cadena===cadena).map(t=>{
  const opciones=q.D2.grupos.YZ.casos.filter(u=>u.id===t.id&&u.cadena===t.cadena)
  assert.equal(opciones.length,1)
  const d=opciones[0]
  const segmentos=x=>[x.k,x.k+1].map(g=>x.proyecciones.filter(p=>p[1]===g&&!p[2]).map(p=>p[0]))
  const a=segmentos(t),b=segmentos(d),fijo=a.every((y,i)=>y.length===1&&b[i].length===1&&y[0]===b[i][0])&&a[1][0]===a[0][0]+1
  const w=O[0].find(u=>u[0]===t.id)[1]
  const listado=[...new Set([...a.flat(),...b.flat()])].map(i=>{
   const tokens=w[i-1],resto=tokens.filter(x=>!quitar.includes(x))
   return {i,tokens,resto,rotulos:tokens.map(x=>dic[x]??'#'+x)}
  })
  return {id:t.id,g1:t.k,g2:d.k,a,b,fijo,listado}
 })
 assert.equal(contextos.length,2)
 const constantes=contextos.every(t=>t.fijo)
 const porPosicion=[0,1].map(j=>{
  if(!constantes)return null
  const [x,y]=contextos.map(t=>t.listado.find(v=>v.i===t.a[j][0]).resto)
  const comunes=[...new Set(x.filter(z=>y.includes(z)))]
  return {x,y,comunes,identificados:comunes.filter(a=>dic[a]).map(a=>dic[a])}
 })
 return {cadena,contextos,constantes,porPosicion}
})
const out={hashM,quitar,datos}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./finalesVoz.json'));console.log('OK finalesVoz')
}else console.log(JSON.stringify(out))

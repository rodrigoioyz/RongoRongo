// B136. node baston/anclasAa2.js [--verificar]
'use strict'

const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const {codigo}=require('./marcosVoz.js')
function medir(ed){
 const [,W,G]=ed.find(r=>r[0]==='Aa2'),n=W.length,m=G.length
 const w=i=>W[i-1],g=i=>codigo(G[i-1])
 const centro=i=>Math.floor((i-.5)*n/m)+1
 const cerca=(i,j)=>Math.abs(j-centro(i))<=3
 const eq=(i,j)=>w(i).join()===w(j).join()
 const v=[],r=[]
 for(let j=1;j<=n-3;j++){
  if(cerca(34,j)&&cerca(36,j+2)&&w(j).length>=2&&eq(j,j+2)&&!eq(j,j+1))v.push(j-34)
  if(cerca(37,j)&&cerca(40,j+3)&&w(j).includes(111)&&w(j+3).includes(194))r.push(j-37)
 }
 const vias=[...new Set([...v,...r])]
 const comparar=fun=>Array.from({length:7},(_,h)=>{
  const k=h+34,i=fun(k)
  return {k,g:g(k),i,w:w(i)}
 })
 const proyeccion=comparar(centro)
 assert.deepEqual(proyeccion.map(t=>t.g),['090','011','090','070','048','076','007'])
 const resultados=vias.map(d=>{
  const tabla=comparar(k=>k+d),rutas=[]
  for(const faltaG of [38,39])for(const faltaW of [38+d,39+d]){
   const asig=[[38,null],[39,null]]
   asig.find(t=>t[0]!==faltaG)[1]=77+2*d-faltaW
   rutas.push({faltaG,faltaW,asig,conserva048:asig.some(([k,j])=>k===38&&j&&w(j).some(x=>[273,330].includes(x)))})
  }
  return {d,tabla,rutas}
 })
 return {n,m,v,r,proyeccion,resultados}
}
const out={hashM,D1:medir(O[0]),D2:medir(O[1])}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./anclasAa2.json'));console.log('OK anclasAa2')
}else console.log(JSON.stringify(out))

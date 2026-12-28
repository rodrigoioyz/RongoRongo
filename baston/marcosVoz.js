// B124. node baston/marcosVoz.js [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const subtitulo='contexto oral, no clase de la palabra ni lectura del signo'
assert.deepEqual([16,0,2,5,13,33,3].map(z=>dic[z]),['kua','ka','i','ki','o','ko','te'])
assert.deepEqual(O[0].map(t=>t.slice(0,2)),O[1].map(t=>t.slice(0,2)))
const cifra=n=>String(n).padStart(3,'0')
const codigo=g=>g.length&&g.every(x=>Number.isInteger(x)&&x>0&&x!==999)?g.map(cifra).join('.'):null
function etiqueta(w,amplio){
 if(w.length>=2&&w[0]===16)return 1
 if(w.length>=3&&[2,5,13].includes(w[0])&&w[1]===3)return -1
 if(amplio&&w.length>=2&&w[0]===0)return 1
 if(amplio&&(w.length>=2&&w[0]===3||w.length>=3&&w[0]===33&&w[1]===3))return -1
 return 0
}
function proyectar([id,W,G]){
 const n=W.length,m=G.length,carga=Array(m).fill(0)
 const dest=W.map((_,i)=>{
  const p=(2*i+1)*m
  if(p%(2*n)===0)return -1
  const k=Math.floor(p/(2*n));carga[k]++;return k
 })
 const filas=W.map((w,i)=>{
  const j=dest[i],causa=j<0?'empate':carga[j]>1?'colision':!codigo(G[j])?'ilegible':null
  return {i:i+1,k:j<0?null:j+1,causa,g:causa?null:codigo(G[j]),p:etiqueta(w,false),a:etiqueta(w,true)}
 })
 assert.equal(filas.filter(q=>q.g).length,new Set(filas.filter(q=>q.g).map(q=>q.k)).size)
 return {id,T:id[0],n,m,filas}
}
function serie(ed){
 const listado=ed.map(proyectar)
 function tabla(q){
  const r=listado.filter(t=>!q||q===t.T),a=r.flatMap(t=>t.filas)
  function resumen(z){
   const b=a.filter(t=>t[z]!==0),P=b.filter(t=>t[z]===1),N=b.filter(t=>t[z]===-1)
   const tiene=t=>t.g!==null
   return {P:P.length,N:N.length,p:P.filter(tiene).length,n:N.filter(tiene).length,
    mixtas:r.filter(t=>new Set(t.filas.filter(v=>tiene(v)&&v[z]).map(v=>v[z])).size===2).length,
    perdidas:Object.fromEntries(['empate','colision','ilegible'].map(x=>[x,b.filter(t=>t.causa===x).length]))}
  }
  return {lineas:r.length,W:a.length,principales:resumen('p'),amplios:resumen('a')}
 }
 return {total:tabla(),piezas:Object.fromEntries([...'ABCE'].map(t=>[t,tabla(t)])),listado}
}
function preparar(){return {hashM,subtitulo,D1:serie(O[0]),D2:serie(O[1])}}
module.exports={preparar,proyectar,etiqueta,codigo}
if(require.main===module){
 const d=preparar()
 if(process.argv.includes('--verificar')){
  assert.deepEqual(d,require('./marcosVoz.json'))
  console.log('OK marcosVoz')
 }else console.log(JSON.stringify(d))
}

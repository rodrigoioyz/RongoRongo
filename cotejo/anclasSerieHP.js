'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const buscar=(a,p)=>a.flatMap((x,i)=>p(x,i)?[i]:[])
const cod=(a,p)=>a.slice(-p.length).join('.')===p.join('.')
const indices=[0,1,2,3,4,5]
function analizar(o){
 const l=capa(o)
 const pares=l.map(({id,g,filas:f})=>{
  const v=g.flatMap((a,i)=>a.map(x=>({x,G:i+1})))
  const G=buscar(v,(u,k)=>u.x===80&&v[k+1]?.x===4)
  const W=buscar(f,t=>cod(t.voz,[370,3,184]))
  return {id,f,v,G,W}
 })
 const inventario=pares.filter(t=>t.G.length||t.W.length).map(t=>[t.id,t.G.length,t.W.length])
 const {v,f,G,W}=pares.find(t=>t.id==='Aa7')
 assert.equal(G.length,6)
 assert.equal(W.length,6)
 const bloques=indices.map(k=>{
  const i=G[k],j=W[k]
  return {n:k+1,G:v[i].G,W:f[j].W,antesG:v.slice(i-4,i),antesW:f.slice(j-4,j).map(t=>[t.W,t.voz])}
 })
 const controles=[]
 for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
  const signo=G.map(i=>v[i-a].x)
  const segmentos=W.map(j=>f[j-b].voz)
  for(const tipos of [[711],[710,711]]){
   const grafico=signo.map(x=>tipos.includes(x))
   const oral=segmentos.map(t=>t.includes(169))
   const aciertos=indices.filter(k=>grafico[k]===oral[k]).length
   const rotaciones=indices.map(h=>indices.filter(k=>grafico[k]===oral[(k+h)%6]).length)
   controles.push({a,b,tipos,signo,grafico,oral,aciertos,rotaciones})
  }
 }
 const cercanos=W.map(j=>f.slice(j-3,j-1).filter(t=>t.voz.includes(169)).map(t=>t.W))
 const conTui=W.map(j=>f.slice(j-3,j-1).filter(t=>[169,434].every(w=>t.voz.includes(w))).map(t=>t.W))
 const signos=G.map(i=>v[i-3].x)
 const resumen=[[711],[710,711]].map(tipos=>{
  const reparto=signos.map(x=>tipos.includes(x))
  return {tipos,giros:indices.map(h=>indices.filter(k=>reparto[k]===!!cercanos[(k+h)%6].length).length)}
 })
 const anterior=W.map(j=>{
   const fin=f[j-1].voz.at(-1)===285?j-2:j-1
   assert.equal(f[fin].voz.at(-1),47)
   return {inicio:f[fin].W,previo:f[fin-1].W,ika:f[fin-1].voz.includes(169),tui:f[fin-1].voz.includes(434)}
 })
 return {inventario,bloques,controles,cercanos,conTui,signos,resumen,anterior}
}
salida('anclasSerieHP',{hash,datos:O.map(analizar)})

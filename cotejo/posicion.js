'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const red=x=>Math.round(x*1e8)/1e8
function prueba(m,x,w,radio){
 const filas=[]
 let masa=[1],observado=0,esperado=0
 for(const {id,g,filas:f} of m){
  const n=f.length
  const signos=g.flatMap((a,i)=>a[0]===x?[{G:i+1,a:a.join('.'),pred:1+Math.floor((i+.5)*n/g.length)}]:[])
  const voz=f.filter(t=>t.voz.join('.')===w).map(t=>t.lectura)
  if(!signos.length||!voz.length)continue
  const dist=Array.from({length:n},(_,k)=>voz.filter(j=>signos.some(s=>Math.abs((j-1+k)%n+1-s.pred)<=radio)).length)
  const prom=dist.reduce((a,b)=>a+b,0)/n
  const aux=Array(masa.length+Math.max(...dist)).fill(0)
  for(let i=0;i<masa.length;i++)for(const a of dist)aux[i+a]+=masa[i]/n
  masa=aux
  filas.push({id,signos,voz,n,obs:dist[0],prom:red(prom)})
  observado+=dist[0]
  esperado+=prom
 }
 assert.ok(Math.abs(masa.reduce((a,b)=>a+b,0)-1)<1e-8)
 return {x,w,radio,filas,observado,esperado:red(esperado),cola:red(masa.slice(observado).reduce((a,b)=>a+b,0))}
}
const datos=O.map(o=>{
 const m=capa(o)
 return [[200,'24'],[27,'5.3.6'],[1,'3.6']].flatMap(([x,w])=>[0,1,2].map(r=>prueba(m,x,w,r)))
})
const sinPieza=O.map(o=>[...'ABCE'].map(tab=>{
 const m=capa(o).filter(l=>l.id[0]!==tab)
 const {observado,esperado,cola}=prueba(m,1,'3.6',1)
 return {tab,observado,esperado,cola}
}))
for(const lista of datos)for(const r of lista)if(r.radio!==1)delete r.filas
salida('posicion',{hash,datos,sinPieza})

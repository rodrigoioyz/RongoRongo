'use strict'
// R212. Reproducir el cómputo anterior y cambiar una regla cada vez.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {rachas,menciones,emparejar}=require('./numerales.js')
const archivo=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,oral]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(archivo.match(/[\w+/=]{500,}/)[0],'base64')))
function calcular(d){
 const filas=[]
 for(const [l,w,g] of oral[d]){
  if(['Ca10','Ca11'].includes(l))continue
  const amplia=w.flatMap((s,i)=>[[345,8],[348,336]].flatMap((ids,j)=>
    ids.some(x=>s.includes(x))?[{W:i+1,n:j+2}]:[]))
  const exacta=menciones(w)
  const r=rachas(g.map(v=>v.map(Math.abs)),w.length,[999])
  const contar=(m,redondear)=>r.flatMap(({G,grupo,n,Wprevista})=>{
   const centro=(G-1+n/2)*w.length/g.length
   const q=m.filter(t=>t.n===n&&(redondear?Math.abs(Wprevista-t.W)<=2:Math.abs(t.W-.5-centro)<=2.5))
   return q.length?[{G,grupo,n,W:q.map(t=>t.W),ids:q.map(t=>w[t.W-1])}]:[]
  })
  const a=contar(amplia,false),b=contar(exacta,false),c=contar(exacta,true)
  const pares=emparejar(rachas(g,w.length),exacta,2).pares
  const unico=emparejar(r,exacta,2).pares.length
  filas.push({l,n:r.length,total:[a.length,b.length,c.length,unico,pares.length],a,b,c,pares})
 }
 const resumen=f=>[0,1,2,3,4].map(k=>filas.filter(f).reduce((s,x)=>s+x.total[k],0))
 return {edicion:d+1,rachas:filas.reduce((s,x)=>s+x.n,0),C:resumen(x=>x.l[0]==='C'),externas:resumen(x=>x.l[0]!=='C'),
  diferencias:filas.filter(x=>new Set(x.total).size>1)}
}
function comprobar(){
 for(const d of [0,1]){
  const a=calcular(d)
  assert.equal(a.rachas,[108,103][d])
  assert.deepEqual(a.C,Array(5).fill(16+d))
  assert.deepEqual(a.externas,[9,6,6,6,6])
  assert.deepEqual(a.diferencias.map(x=>[x.l,x.a[0].G,x.a[0].W[0]]),
   [['Bv2',6,6],['Ab6',90+2*d,115],['Er6',30+d,38]])
  for(const x of a.diferencias){
   const ids=x.a[0].ids[0]
   assert(ids.includes(8)&&!ids.includes(345)&&!ids.includes(348))
   assert(ids[ids.indexOf(8)-1]!==7)
  }
 }
}
if(require.main===module){comprobar(); console.log(JSON.stringify([0,1].map(calcular)))}
module.exports={calcular,comprobar}

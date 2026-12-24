'use strict'
// R207. El doble 022 se localiza sin mirar el numeral ni la variante de trazo.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const fuente=p=>fs.readFileSync(path.join(__dirname,'../experimentos',p),'utf8')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(
 fuente('Viento_lluvia.js').match(/[\w+/=]{500,}/)[0],'base64')))
const tipos=JSON.parse(fuente('Prueba_022.js').match(/, aligned=(\[\{[^\n]+\])$/m)[1])
const {rachas}=require('../mamari/numerales.js')
function calcular(d){
 const pares=[],voces=[]
 const indices=(w,f)=>w.flatMap((v,i)=>f(v)?[i+1]:[])
 for(const [l,w,g] of O[d]){
  const t=tipos[d][l],n=g.flat().filter(x=>x===22).length
  assert.equal(n,t.length,l)
  const dobles=rachas(g,w.length).filter(x=>x.n===2&&x.grupo==='22')
  const H=indices(w,v=>v.includes(176))
  const T=indices(w,v=>v.includes(400)||v.some((x,i)=>x===65&&v[i+1]===41))
  const ubicaciones=indices(w,v=>v.includes(176)&&v.includes(345))
  const cerca=(a,b)=>Math.abs(a-b)<=2
  for(const {G,Wprevista} of dobles){
   const k=g.slice(0,G-1).flat().filter(x=>x===22).length
   pares.push({l,G,tipo:t.slice(k,k+2),Wprevista,hokohuki:H.filter(j=>cerca(j,Wprevista)),
    tapamea:T.filter(j=>cerca(j,Wprevista)),conDos:ubicaciones.filter(j=>cerca(j,Wprevista))})
  }
  for(const W of ubicaciones){
   const orden=w[W-1].indexOf(345)<w[W-1].indexOf(176)?'erua primero':'erua después'
   const vecinos=dobles.filter(x=>cerca(x.Wprevista,W)).map(x=>x.G)
   const otros=g.flatMap((grupo,i)=>grupo.length===3&&grupo[0]===65&&grupo[2]===65&&
    cerca(1+Math.floor((i+.5)*w.length/g.length),W)?[{G:i+1,grupo}]:[])
   voces.push({l,W,orden,signos022:n,vecinos,otros})
  }
 }
 const simetrias=M[d].flatMap(([l,g])=>g.flatMap((a,i)=>a.length===3&&a[0]===65&&a[2]===65?[{l,G:i+1,a}]:[]))
 return {pares,voces,simetrias}
}
function comprobar(){
 const r=[0,1].map(calcular)
 for(const {pares,voces} of r){
  assert.deepEqual(['bb','ff','fb'].map(t=>pares.filter(p=>p.tipo===t).length),[6,2,1])
  assert.deepEqual(voces.map(v=>[v.l,v.W,v.signos022]),[['Bv12',33,0],['Ca5',10,3],['Ev8',32,6]])
  assert(voces.every(v=>v.vecinos.length<=1))
 }
 return r
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={calcular,comprobar}

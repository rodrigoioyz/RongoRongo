'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict')
const {D1,D2}=require('../baston/listaHP.json')
const componentes=(e,p)=>e.filas.map(t=>t[p][3].flatMap(g=>g.split('.').map(Number)))
const leg=x=>x>0&&x!==999
function* ordenes(a){
 if(!a.length){yield [];return}
 for(const j of a)for(const p of ordenes(a.filter(k=>k!==j)))yield [j,...p]
}

function contrastar(e,p){
 const a=componentes(e,p),id=a.map((_,k)=>k)
 function par(i,j){
  const x=a[i],y=a[j]
  const comunes=[...new Set(x.filter(v=>leg(v)&&y.includes(v)))]
  const seguro=[...x,...y].every(leg)
  const bordes=[]
  for(let n=1;n<=Math.min(x.length,y.length);n++){
   const t=x.slice(-n)
   if(t.every((v,k)=>leg(v)&&v===y[k]))bordes.push(n)
  }
  return {i:i+1,j:j+1,comunes,seguro,bordes}
 }
 const pares=id.flatMap(i=>id.filter(j=>j>i).map(j=>par(i,j)))
 function resumen(n){
  const reales=pares.filter(t=>t.j===t.i+1&&t.j<=n)
  const completos=a.slice(0,n).every(t=>t.every(leg))
  const hist={}
  if(completos)for(const u of ordenes(id.slice(0,n))){
   const k=u.slice(1).filter((j,h)=>par(u[h],j).comunes.length).length
   hist[k]=(hist[k]||0)+1
  }
  return {n,seguros:reales.filter(t=>t.seguro).length,conBorde:reales.filter(t=>t.bordes.length).length,
   comparten:reales.filter(t=>t.comunes.length).length,hist}
 }
 return {p,pares,cortes:[7,6].map(resumen)}
}
const datos=[D1,D2].map(e=>['H','P'].map(p=>contrastar(e,p)))
assert.ok(datos[1].every(t=>Object.values(t.cortes[0].hist).reduce((a,b)=>a+b,0)===5040))
salida('cadenaSerieHP',{datos})

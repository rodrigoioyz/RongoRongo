'use strict'
const {salida,leer}=require('./base.js'),assert=require('node:assert/strict')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const K=[710,711,700],leg=t=>/^\d+[A-Za-z]*$/.test(t)&&parseInt(t)>0&&parseInt(t)!==999
const registros=[]
for(const [id,l] of Object.entries(T)){
 const grupos=l.replace(/\*$/,'').split('-')
 const u=grupos.flatMap((a,i)=>a.split(/[.:;]/).map((z,k)=>({G:i+1,k:k+1,z:z.replace(/^0+(?=\d)/,'')})))
 for(const [i,t] of u.entries()){
  const n=parseInt(t.z)
  if(!K.includes(n))continue
  const izq=u[i-1]?.z,der=u[i+1]?.z
  registros.push({id,...t,n,grupo:grupos[t.G-1],izq,der,apto:[izq,t.z,der].every(s=>s&&leg(s))||false})
 }
}
function medir(n){
 const casos=registros.filter(t=>t.n===n&&leg(t.z))
 const lista=[...new Set(casos.map(t=>t.z))].sort()
 return lista.map(z=>{
  const a=casos.filter(t=>t.z===z),b=a.filter(t=>t.apto)
  const comparar=d=>b.flatMap(x=>registros.filter(y=>y.n===d&&y.apto&&x.id[0]!==y.id[0]
   &&parseInt(x.izq)===parseInt(y.izq)&&parseInt(x.der)===parseInt(y.der)).map(y=>({
    id:x.id,G:x.G,dest:y.id,H:y.G,forma:y.z,letras:x.izq===y.izq&&x.der===y.der})))
  return {z,n:a.length,aptos:b.length,a711:comparar(711),a700:comparar(700)}
 })
}
const series=medir(710)
assert.equal(series.reduce((s,t)=>s+t.n,0),37)
salida('formasIka',{series,peces:registros.filter(t=>t.n!==700)})

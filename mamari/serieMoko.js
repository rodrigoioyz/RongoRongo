'use strict'
// R194. Dos búsquedas por prefijo. No usar el cuarto o quinto lugar como criterio de selección.
const {leer}=require('./baseMamari.js'), {oral}=require('./vozMamari.js')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(
 leer('../experimentos/Viento_lluvia.js').match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const assert=require('node:assert/strict')
const inicios=(a,p)=>a.flatMap((_,i)=>p.every((v,j)=>a[i+j]?.includes(v))?[i]:[])
const simple=v=>v?.length===1?v[0]:null
function medir(d){
 const casos=[],sinVoz=[],graf=[],hab=[],control=[]
 for(const [l,g] of M[d]){
  for(const i of inicios(g,[760,40,6])){
   graf.push([l,i+1])
   if(!O[d].some(t=>t[0]===l))sinVoz.push([l,i+1])
  }
 }
 for(const [l,w,g] of O[d]){
  const G=inicios(g,[760,40,6]),W=inicios(w,[220,77,178])
  for(const j of W)hab.push([l,j+1])
  if(G.length||W.length){
   // En C las matrices gráfica y oral tienen la misma orientación dentro de cada línea.
   assert.equal(G.length,W.length,l)
   const s=oral({l,W:w})
   G.forEach((i,k)=>{
    const j=W[k],grupo=g.slice(i,i+5).map(simple)
    casos.push({l,G:i+1,W:j+1,grupo,voz:s.slice(j,j+5),manu:w[j+3].includes(40),
     rere:w[j+3].includes(39),kara:w[j+3].includes(443),mauga:w[j+4].includes(330),inoino:w[j+4].includes(228)})
   })
  }else{
   // Control exploratorio. Solo grupos simples. Separar las ambigüedades y las ausencias.
   g.forEach((v,i)=>{
    if(![400,430].includes(simple(v)))return
    const cerca=w.flatMap((u,j)=>u.includes(40)&&Math.abs((2*i+1)*w.length-(2*j+1)*g.length)*100<=8*g.length*w.length?[j]:[])
    const compartida=cerca.length===1&&g.some((b,h)=>h!==i&&[400,430].includes(simple(b))&&
      Math.abs((2*h+1)*w.length-(2*cerca[0]+1)*g.length)*100<=8*g.length*w.length)
    const seg=cerca.length===1&&!compartida?w[cerca[0]]:null
    control.push({l,G:i+1,ave:v[0],W:cerca.map(j=>j+1),clase:!cerca.length?'ausente':!seg?'ambigua':seg.includes(39)?'rere':'otra'})
   })
  }
 }
 const resumen=[400,430].map(ave=>{
  const h=control.filter(x=>x.ave===ave)
  return {ave,total:h.length,...Object.fromEntries(['rere','otra','ambigua','ausente'].map(clase=>[clase,h.filter(x=>x.clase===clase).length]))}
 })
 return {edicion:d+1,lineasGraficas:M[d].length,lineasOrales:O[d].length,graf,hab,sinVoz,casos,resumen,control}
}
const datos=[0,1].map(medir)
assert.deepEqual(datos[0].casos,datos[1].casos)
assert.equal(datos[0].casos.length,6)
if(require.main===module)console.log(JSON.stringify(datos,null,2))
// R206. Reasignar tres menciones de rere entre las seis posiciones, con márgenes fijos.
function contrasteLocal(){
 const casos=datos[0].casos
 const cuantos=f=>casos.filter(f).length
 const total=cuantos(x=>x.rere)
 const observado=cuantos(x=>x.rere&&x.grupo[3]===400)
 const hist=Array(total+1).fill(0)
 for(let mascara=0;mascara<2**casos.length;mascara++){
  const puestos=casos.filter((x,i)=>mascara&(1<<i))
  if(puestos.length===total)hist[puestos.filter(x=>x.grupo[3]===400).length]++
 }
 const n=hist.reduce((a,b)=>a+b,0)
 return {hist,n,observado,unaCola:hist.slice(observado).reduce((a,b)=>a+b,0)/n,
  dosColas:hist.filter(k=>k<=hist[observado]).reduce((a,b)=>a+b,0)/n}
}
module.exports={datos,contrasteLocal}

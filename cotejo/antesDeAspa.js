'use strict'
const {matrices,T}=require('./tramo450'),{salida}=require('./base')
const metas=[99,522]
function medir(m,ver=false){
 const lista=[]
 for(const [id,g] of m)for(let i=0;i<g.length;i++){
  const a=g[i]
  let iz=0,de=0
  while(g[i-1-iz]?.includes(3))iz++
  while(g[i+1+de]?.includes(3))de++
  const caso=a.length===1&&metas.includes(a[0])
  lista.push({id,G:i+1,iz,de,a,caso,prev:g[i-1]||[],desp:g[i+1]||[]})
 }
 const simples=lista.filter(t=>t.caso)
 function contar(l){
  return [l.length,...metas.map(x=>l.filter(t=>t.caso&&t.a[0]===x).length)]
 }
 const sensibilidad=[1,2,3,4,5,6].map(k=>({k,antes:contar(lista.filter(t=>t.iz>=k)),
  despues:contar(lista.filter(t=>t.de>=k))}))
 const casos=lista.filter(t=>t.iz>=2||t.de>=2||t.caso&&(t.iz||t.de)||t.a.some(x=>metas.includes(x))&&(t.iz||t.de))
 const segmentos=lista.filter(t=>t.iz>=2&&!t.a.includes(3))
 const extremos=segmentos.filter(t=>!t.a.includes(0)&&!t.a.includes(999))
 const sin670=simples.filter(t=>t.iz>=2&&!t.prev.some(x=>[670,671].includes(x)))
 const sinAHPQ=simples.filter(t=>t.iz>=2&&!/^[AHPQ]/.test(t.id))
 return {total:contar(lista),sensibilidad,fin:contar(segmentos),legible:contar(extremos),sin670,sinAHPQ,casos,
  muestras:ver?casos.filter(t=>t.caso&&t.iz>=2).map(t=>[t.id,t.G,T[t.id].split('-').slice(t.G-3,t.G+1)]):undefined}
}
const aproximacion=Object.entries(T).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(
 t=>t.split(/[.:;']/).map(u=>/^\d+[A-Za-z]*[!?]*$/.test(u)?parseInt(u,10):0))])
const r=medir(aproximacion)
salida('antesDeAspa',{datos:matrices.map((m,i)=>medir(m,i===0)),conDudas:{sensibilidad:r.sensibilidad,
 casos:r.casos.filter(t=>t.caso&&t.iz>=2)}})

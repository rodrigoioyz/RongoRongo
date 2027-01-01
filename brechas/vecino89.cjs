'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1066. ¿Puede el grupo a la derecha explicar por sí solo qué marca hay?
// Análisis exploratorio de los dos contextos que se observaron en los calcos.
const zonas=t=>/^(H[ra][78]|P[ra]7|Q[ra]7)$/.test(t.id)
const externos=t=>!'HPQ'.includes(t.id[0])
const s=[],pares=[]
for(const c of ed){
 const w=[]
 for(const L of datos[c])for(const [i,t] of L.entries()){
  const derecha=t.a.join('.')
  if(!['99','4.52','4.10'].includes(derecha))continue
  const a=L[i-1],antes=a?.a.join('.')||'-'
  const fila={c,ref:t.ref,forma:t.raw,derecha,antes,prev:a?.raw||'-',dosAntes:L[i-2]?.raw||'-',despues:L[i+1]?.raw||'-',
   fuera:+!zonas(t),otraFamilia:+externos(t)}
  w.push(fila)
  if(['1','5'].includes(antes))pares.push(fila)
 }
 for(const d of ['99','4.52','4.10'])for(const filtro of ['total','fueraLineas','fueraHPQ']){
  const v=w.filter(t=>t.derecha===d&&(filtro==='total'||(filtro==='fueraLineas'?t.fuera:t.otraFamilia)))
  s.push({c,d,filtro,total:v.length,izquierda:v.filter(t=>t.antes!=='-').length,uno:v.filter(t=>t.antes==='1').length,cinco:v.filter(t=>t.antes==='5').length})
 }
}
tabla('vecino89',s)
tabla('contrastes89',pares)

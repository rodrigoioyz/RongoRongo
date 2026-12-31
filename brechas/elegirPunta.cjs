'use strict'
// B896. Clasificación condicional de las 41 posiciones con una sola clase nominal próxima.
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs')
const L=fs.readFileSync(__dirname+'/perfilPunta.tsv','utf8').trim().split(/\r?\n/).slice(1).map(w=>w.split('\t'))
 .filter(t=>t[4]==='4'&&['ihe','hokohuki'].includes(t[6])).map(t=>({id:t[0],ref:t[2],clase:t[6],ratio:+t[11]}))
assert(L.length===41)
const med=a=>{
 const v=a.map(t=>t.ratio).sort((a,b)=>a-b)
 return v.length?(v[(v.length-1)>>1]+v[v.length>>1])/2:null
}
const filas=[],res=[]
for(const u of L){
 const objeto=u.id[0]
 for(const regla of ['mayoria','perfil','pieza','perfilSinPieza']){
  const A=L.filter(t=>regla==='pieza'?t.id[0]===objeto&&t.id!==u.id:regla==='perfilSinPieza'?t.id[0]!==objeto:t.id!==u.id)
  const I=A.filter(t=>t.clase==='ihe'),H=A.filter(t=>t.clase==='hokohuki')
  const mI=med(I),mH=med(H)
  const dif=regla.startsWith('perfil')?(mI===null||mH===null?0:Math.abs(u.ratio-mH)-Math.abs(u.ratio-mI)):I.length-H.length
  const pred=Math.abs(dif)<1e-10?'empate':dif>0?'ihe':'hokohuki'
  filas.push({...u,regla,i:I.length,h:H.length,medI:mI??'-',medH:mH??'-',pred,acierto:+(pred===u.clase)})
 }
}
for(const regla of [...new Set(filas.map(t=>t.regla))])for(const obj of ['A','B','C','E','total']){
 const a=filas.filter(t=>t.regla===regla&&(obj==='total'||t.id[0]===obj))
 res.push({regla,obj,n:a.length,aciertos:a.filter(t=>t.acierto).length,empates:a.filter(t=>t.pred==='empate').length,acI:a.filter(t=>t.acierto&&t.clase==='ihe').length,acH:a.filter(t=>t.acierto&&t.clase==='hokohuki').length})
}
tabla('elegirPunta',filas)
tabla('resElegirPunta',res)

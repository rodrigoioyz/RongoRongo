'use strict'
// B547. Las coordenadas están en píxeles originales. Los errores de lectura
// son márgenes exploratorios por punto, no errores estándar.
const {salida}=require('./base.js')
const assert=require('node:assert/strict')
const sitios=[
 {lugar:'I4 G55',tipo:384,cabeza:138,vecino:168,y:[9,44],codo:[147,30],muneca:[156,18],error:[2,3,4,2,2,3]},
 {lugar:'I2 G61',tipo:386,cabeza:210,vecino:242,y:[85,124],codo:[222,106],muneca:[231,95],error:[2,2,2,2,2,3]}
]
function calcular(p){
 const {cabeza,vecino,y,codo,muneca}=p
 const d=vecino-cabeza,h=y[1]-y[0],dx=muneca[0]-codo[0],dy=codo[1]-muneca[1]
 const grados=(x,y)=>Math.atan2(y,x)*180/Math.PI
 function limites([a,b,c,e,f,g]){
  const v=a+b,w=c+e,t=f+g
  assert.ok(dx>t&&dy>t&&h>w&&d>v)
  return {distancia:[d-v,d+v],razon:[(d-v)/(h+w),(d+v)/(h-w)],
    grados:[grados(dx+t,dy-t),grados(dx-t,dy+t)]}
 }
 return {d,h,razon:d/h,dx,dy,grados:grados(dx,dy),unPixel:limites(Array(6).fill(1)),lectura:limites(p.error)}
}
const valores=sitios.map(calcular)
const diferencia=Object.fromEntries(['unPixel','lectura'].map(e=>[e,Object.fromEntries(
 ['distancia','razon','grados'].map(k=>{
  const [a,b]=valores.map(t=>t[e][k])
  return [k,[a[0]-b[1],a[1]-b[0]]]
 })
)]))
salida('brazoI',{sitios,valores,diferencia384menos386:diferencia})

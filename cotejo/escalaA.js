'use strict'
// B550. Control horizontal posterior. No se volvieron a colocar los ejes de B549.
const {salida}=require('./base.js')
const assert=require('node:assert/strict')
const {resultados:r}=require('./brazoA.json')
const extremos={'Aa1 G63':[553,596],'Aa1 G65':[711,754],'Aa6 G53':[601,645],'Aa6 G66':[1988,2027]}
const filas=Object.entries(extremos).map(([id,[x0,x1]])=>{
 const {codigo,cabeza,D,H,margen}=r.find(p=>p.id===id)
 assert.ok(x0<cabeza&&cabeza<x1)
 const ancho=x1-x0
 const rango=e=>[(D-2*e)/(ancho+2*e),(D+2*e)/(ancho-2*e)]
 return {id,codigo,cabeza,x0,x1,D,H,ancho,vertical:D/H,horizontal:D/ancho,aspecto:H/ancho,
   unPixel:rango(1),tresPixeles:rango(3),visual:rango(margen)}
})
const pares=filas.filter(p=>p.codigo===384).flatMap(a=>filas.filter(p=>p.codigo===386).map(b=>({
 id:[a.id,b.id],alto:a.vertical-b.vertical,ancho:a.horizontal-b.horizontal,
 solapamiento3:Math.min(a.tresPixeles[1],b.tresPixeles[1])-Math.max(a.tresPixeles[0],b.tresPixeles[0])
})))
// Punto distal tentativo, no vecino ni muñeca. Ambas vistas pertenecen a Aa7 G34.
const g=r.find(p=>p.id==='Aa7 G34')
const vistas=[['izquierda',3270,3360,169,303],['centro',g.cabeza,499,g.min,g.max]]
 .map(([panel,eje,punta,y0,y1])=>({panel,eje,punta,y0,y1,alcance:(punta-eje)/(y1-y0)}))
salida('escalaA',{filas,pares,vistas,cambioAlcance:vistas[0].alcance-vistas[1].alcance})

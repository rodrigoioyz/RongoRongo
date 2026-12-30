'use strict'
// B549. Coordenadas de fotos de Tahua sin giro. No trasladar al calco.
// Los extremos de la altura se expresan como coordenadas, no como número de filas.
const {salida}=require('./base.js')
const assert=require('node:assert/strict')
const casos=[
 ['Aa1 G63','derecha',384,0,574,653,949,1037,5,[607,993],[624,968]],
 ['Aa1 G65','derecha',384,0,733,812,952,1038,5,[768,1003],[782,976]],
 ['Aa6 G53','centro',386,180,625,535,402,535,6,[597,458],[580,505]],
 ['Aa6 G66','izquierda',386,180,2008,1917,334,470,10,[1978,410],null],
 ['Aa7 G22','izquierda',386,0,2263,2390,184,311,8,[2295,268],null],
 ['Aa7 G34','centro',386,0,412,540,241,381,8,[435,331],null]
]
function medida([id,panel,codigo,giro,cabeza,vecino,min,max,margen,codo,muneca]){
 const signo=giro===180?-1:1
 const D=signo*(vecino-cabeza),H=max-min
 assert.ok(D>2*margen&&H>2*margen)
 const intervalo=e=>[(D-2*e)/(H+2*e),(D+2*e)/(H-2*e)]
 const dx=muneca?signo*(muneca[0]-codo[0]):null
 const dy=muneca?signo*(codo[1]-muneca[1]):null
 const grados=(x,y)=>Math.atan2(y,x)*180/Math.PI
 const ang=e=>[grados(dx+2*e,dy-2*e),grados(dx-2*e,dy+2*e)]
 const angulo=muneca?{dx,dy,grados:grados(dx,dy),unPixel:ang(1),lectura:ang(margen)}:null
 return {id,panel,codigo,giro,cabeza,vecino,min,max,margen,codo,muneca,
  ladoCodo:signo*(codo[0]-cabeza),D,H,razon:D/H,unPixel:intervalo(1),lectura:intervalo(margen),angulo}
}
const resultados=casos.map(medida)
const principal=resultados.slice(0,4)
const diferencia=principal.slice(0,2).flatMap(a=>principal.slice(2).map(b=>({
 grupo:[a.id,b.id],d:a.razon-b.razon,min1:a.unPixel[0]-b.unPixel[1],minLectura:a.lectura[0]-b.lectura[1]
})))
salida('brazoA',{resultados,diferencia})

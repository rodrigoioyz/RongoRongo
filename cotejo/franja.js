'use strict'
// B555. Regla en planFranja.md. No utiliza el contorno ni la conectividad de B552.
const {salida}=require('./base.js'),assert=require('node:assert/strict')
const i=require('./mismaLineaI.json').medidas,bandas=require('./bandasAnchasI.json')
const otras=require('./bandasAHP.json')
function posicion(p,b){
 const {I,G,c,H}=p
 assert.deepEqual([I,G],[b.I,b.G])
 const x0=Math.ceil(H/5),x1=Math.floor(H/2),y0=Math.round(2*H/5),y1=y0+1
 const y=b.inicio??4
 const id={I,G,c,H,x0,x1,y0,y1}
 if(x0<2||x1>b.fin||y0<y||y1-y>=b.filas.length)return {...id,z:null,motivo:'incompleta'}
 let w=0,m=0
 for(const j of [y0,y1]){
  const fila=Buffer.from(b.filas[j-y],'hex')
  assert.equal(fila.length,b.fin-1)
  for(let x=x0;x<=x1;x++){
   const valor=255-fila[x-2]
   w+=valor
   m+=valor*x
  }
 }
 return w?{...id,w,m,z:m/(w*H)}:{...id,z:null,motivo:'blanca'}
}
const I=i.map((p,j)=>posicion(p,bandas[j])),AHP=otras.map(p=>posicion(p,p))
function evaluar(entrenamiento,casos){
 const medianas=[384,386].map(c=>{
  const a=entrenamiento.filter(p=>p.c===c&&p.z!==null).map(p=>p.z).sort((u,v)=>u-v)
  assert.ok(a.length)
  return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2
 })
 const filas=casos.map(p=>{
  const d=diferenciaDistancias(p.z)
  const pred=p.z===null||Math.abs(d)<1e-12?null:d<0?384:386
  return {...p,pred}
 })
 function diferenciaDistancias(z){return Math.abs(z-medianas[0])-Math.abs(z-medianas[1])}
 const aciertos=filas.filter(p=>p.pred===p.c).length
 const ausencias=filas.filter(p=>p.pred===null).length
 return {medianas,n:filas.length,aciertos,errores:filas.length-ausencias-aciertos,ausencias,
  constante384:filas.filter(p=>p.c===384).length,filas}
}
const externo=evaluar(I,AHP)
const porPieza=['A','H','P'].map(k=>evaluar(I,AHP.filter(p=>p.I.startsWith(k))))
const porLinea=[2,4,14].map(k=>evaluar(I.filter(p=>p.I!==k),I.filter(p=>p.I===k)))
salida('franja',{externo,porPieza,porLinea})

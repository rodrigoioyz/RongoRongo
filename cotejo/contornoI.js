'use strict'
// B552. Banda del contorno orientado a la derecha, independiente del extremo t.
const {salida}=require('./base.js'),assert=require('node:assert/strict')
const {medidas}=require('./mismaLineaI.json'),bandas=require('./bandasAnchasI.json')
assert.equal(medidas.length,bandas.length)
const mediana=a=>[...a].sort((a,b)=>a-b)[1]
function medir(p,b,u,ampliar){
 assert.deepEqual([p.I,p.G,p.D-2],[b.I,b.G,b.fin])
 const fin=ampliar?b.fin:Math.min(b.fin,Math.round(p.H*.56))
 const puntosTinta=b.filas.flatMap((z,j)=>Array.from(Buffer.from(z,'hex'))
  .flatMap((v,i)=>v<u&&i+2<=fin?[[i+2,j+(b.inicio??4)]]:[]))
 const cerca=([x,y])=>(x-p.H*.40)**2+(y-p.H*.40)**2
 const semilla=puntosTinta.reduce((a,d)=>cerca(a)<=cerca(d)?a:d)
 const conjunto=new Set(ampliar===2?puntosTinta.filter(([x,y])=>
  x>=.25*p.H&&x<=.55*p.H&&y===Math.round(.4*p.H)):[semilla])
 if(ampliar)for(const [x,y] of conjunto)for(const v of puntosTinta)
  if(Math.abs(v[0]-x)<=1&&Math.abs(v[1]-y)<=1)conjunto.add(v)
 function borde(fraccion){
  const y=Math.round(p.H*fraccion)
  const puntos=[y-1,y,y+1].map(j=>{
   return Math.max(0,...puntosTinta.filter(v=>v[1]===j&&(!ampliar||conjunto.has(v))).map(v=>v[0]))
  })
  if(puntos.includes(0))return {y,puntos,x:null,relativo:null}
  const x=mediana(puntos)
  return {y,puntos,x,tocaLimite:puntos.includes(fin),relativo:x/p.H}
 }
 const alto=borde(.25),bajo=borde(.40)
 return {I:p.I,G:p.G,c:p.c,semilla,alto,bajo,retroceso:alto.x&&bajo.x?alto.x-bajo.x:null}
}
const corte=.54
const clasificar=(v)=>v===null?null:(v>=corte?386:384)
const ensayos=[0,1,2].flatMap(ampliar=>[96,128,160].map(u=>{
 const muestras=medidas.map((p,i)=>medir(p,bandas[i],u,ampliar))
 const diferencias=muestras.filter(a=>a.c===384&&a.retroceso!==null).flatMap(a=>muestras
 .filter(b=>b.c===386&&b.retroceso!==null&&a.I===b.I).map(b=>({
 I:a.I,G:[a.G,b.G],alto:a.alto.relativo-b.alto.relativo,bajo:a.bajo.relativo-b.bajo.relativo,
 retroceso:a.retroceso-b.retroceso,recorte:[a,b].some(p=>p.alto.tocaLimite||p.bajo.tocaLimite)
 })))
 const aciertos=campo=>muestras.filter(m=>clasificar(m[campo].relativo)===m.c).length
 return {ampliar,u,muestras,diferencias,alto:aciertos('alto'),bajo:aciertos('bajo')}
}))
if(require.main===module)salida('contornoI',{corte,ensayos})
module.exports={medir,corte,clasificar}

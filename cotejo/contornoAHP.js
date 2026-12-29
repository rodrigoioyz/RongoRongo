'use strict'
// B553. Aplicar el clasificador ya fijado por B552. No reentrenar.
const {salida}=require('./base.js'),assert=require('node:assert/strict')
const {medir,corte,clasificar}=require('./contornoI.js'),datos=require('./bandasAHP.json')
assert.equal(corte,.54)
assert.equal(datos.length,10)
const pruebas=[128,96,160].map(u=>{
 const filas=datos.map(p=>{
  const {alto,bajo}=medir(p,p,u,2)
  return {I:p.I,G:p.G,c:p.c,alto,bajo,pred:clasificar(alto.relativo),control:clasificar(bajo.relativo)}
 })
 function resumen(a){
  return {n:a.length,mayoria384:a.filter(t=>t.c===384).length,aciertos:a.filter(t=>t.pred===t.c).length,
   sinMedida:a.filter(t=>t.pred===null).length,limite:a.filter(t=>t.alto.tocaLimite).length,
   aciertosControl:a.filter(t=>t.control===t.c).length,ausentesControl:a.filter(t=>t.control===null).length}
 }
 return {u,filas,todos:resumen(filas),sinTope:resumen(filas.filter(t=>!t.alto.tocaLimite&&t.pred!==null)),
  porPieza:Object.fromEntries(['A','H','P'].map(k=>[k,resumen(filas.filter(t=>t.I.startsWith(k)))]))}
})
salida('contornoAHP',{corte,pruebas})

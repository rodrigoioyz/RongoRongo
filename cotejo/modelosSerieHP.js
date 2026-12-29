'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict')
// Cada número remite a la fila de la primera mención del individuo.
// 19 representa al padre mencionado en la fila 20. No se supone un reinado 19.
const E=[[1],[2,1],[3,2],[4,3],[5,3],[6,5],[7,6],[8,7],[9,8],[10,9]]
const H=[[20,19],[21,20],[22,20],[23,22],[24,23],[25,24],[26,25],[27,26],[28,27],[29,27],[30,28]]
// Cada tramo crea un extremo nuevo. En el cuarto tramo se conserva
// la discrepancia de la fuente rapanui en la identificación del inicio.
const T=[[1,2],[2,3],[3,4],[5,6],[6,7]]
function medir(lista,lado){
 const cambios=lista.slice(1).map((a,i)=>{
  const anterior=lista[i]
  return {entre:[i+1,i+2],comun:a.some(x=>anterior.includes(x)),
   directo:anterior[lado]===a[1-lado]}
 })
 return {lista,cambios,comparten:cambios.filter(t=>t.comun).length,directos:cambios.filter(t=>t.directo).length}
}
const datos={E:medir(E,0),E_sin_unificar:medir(E.map(a=>a[0]===6?[6,-5]:a),0),
 H:medir(H,0),T:medir(T,1),T_unificando:medir(T.map(([a,b])=>[a===5?4:a,b]),1)}
assert.deepEqual(Object.values(datos).map(x=>[x.comparten,x.directos]),[[9,8],[8,7],[9,7],[3,3],[4,4]])
salida('modelosSerieHP',datos)

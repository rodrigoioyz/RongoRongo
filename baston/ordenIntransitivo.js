// B141. node baston/ordenIntransitivo.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
// Kieviet 2017, p. 377, tablas 8.1 y 8.2. A solo = sin O expreso.
const entradas={antiguos:{n:1468,sinS:765,S:703,A:39,Vantes:693,Vdespues:49},
 recientes:{n:3411,sinS:1780,S:1631,A:167,Vantes:1491,Vdespues:307}}
function acotar(t){
 const {n,sinS,S,A,Vantes,Vdespues}=t
 assert.equal(n-sinS,S)
 assert.equal(S+A,Vantes+Vdespues)
 const casos=[]
 for(let va=0;va<=A;va++){
  const av=A-va,vs=Vantes-va,sv=Vdespues-av
  if(vs<0||sv<0)continue
  assert.equal(vs+sv,S)
  casos.push({vs,sv,va,av})
 }
 casos.sort((a,b)=>a.vs-b.vs)
 return {asignaciones:casos.length,minimo:casos[0],maximo:casos.at(-1),fraccionVS:[casos[0].vs/S,casos.at(-1).vs/S]}
}
const antiguo=acotar(entradas.antiguos),reciente=acotar(entradas.recientes)
const totalS=entradas.antiguos.S+entradas.recientes.S
const auditoria={leidoS:2345,totalS,resta:4879-2545}
assert.equal(totalS,auditoria.resta)
const out={entradas,antiguo,reciente,auditoria}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./ordenIntransitivo.json'));console.log('OK ordenIntransitivo')
}else console.log(JSON.stringify(out))

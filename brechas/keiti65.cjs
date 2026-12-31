'use strict'
// B797. node brechas/keiti65.cjs cotejo [--verificar]
const {keys,val,tabla,assert}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const T=new Map(campos.map(t=>[t.loc,t.txt]))
// Cotejo manual. Las claves del apéndice 2 se anotan como intervalos de filas.
// Una entrada vacía en Barthel no adjudica la fila al grupo más próximo.
const datos=[
 ['Er3-005',6,139,140,'38 66','posible'],
 ['Er3-026',28,176,178,'71 66 71','centro'],
 ['Er4-011',10,212,214,'2 1 2','entorno'],
 ['Er8-011',11,488,490,'10 66 10','centro'],
 ['Ev6-009',8,973,974,'28 6','control'],
 ['Ev6-033',34,1015,1016,'400 66','centro'],
 ['Ev6-034',35,1017,1019,'6 1 6','entorno'],
 ['Ev6-035',36,1020,1021,'400 66','centro'],
 ['Ev6-037',38,1023,1024,'6 1','control'],
 ['Ev6-038',39,1025,1026,'6 1','control'],
 ['Ev7-008',8,1037,1039,'71 66 71','centro']
]
const filas=datos.map(([lugar,g,filaInicial,filaFinal,PP,uso])=>{
 const campo=lugar.split('-')[0]+'#'+g
 assert.equal(filaFinal-filaInicial+1,PP.split(' ').length)
 assert(T.has(campo)&&val(lugar)!=='-')
 return {lugar,RRC:val(lugar),campo,T:T.get(campo),filaInicial,filaFinal,PP,uso}
})
const e=keys.filter(k=>k[0]==='E'&&val(k).split('.').includes('65'))
const a=filas.filter(r=>r.RRC.split('.').includes('65'))
assert.deepEqual(a.map(r=>r.lugar),e)
assert.equal(a.length,6)
assert.equal(a.filter(r=>r.uso==='centro'&&r.T.split('.').includes('65')&&r.PP.split(' ').includes('66')).length,5)
assert.equal(filas.filter(r=>r.T==='13').length,2)
tabla('keiti65',filas)

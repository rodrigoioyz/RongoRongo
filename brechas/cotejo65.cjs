'use strict'
// B795. node brechas/cotejo65.cjs cotejo [--verificar]
const {keys,val,m,tabla,assert,bases}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
const hay=(k,x)=>val(k).split('.').includes(x)
const todo=keys.filter(k=>hay(k,'65'))
assert.equal(todo.length,199)
assert.equal(keys.filter(k=>hay(k,'64')).length,0)
const foco=todo.filter(k=>bases.some(x=>hay(k,x)))
// Correspondencias propuestas tras el examen de ambas secuencias. El segundo
// campo localiza T, no convierte automáticamente la clasificación de RRC.
const mapas={
 'Av4-046':'Ab4#46','Av4-047':'Ab4#47','Ba5-013':'Br5#13','Ba5-014':'Br5#14',
 'Bb10-025':'Bv10#25','Bb3-036':'Bv3#37','Bb9-050':'Bv9#51','Cv2-018':'Cb2#18',
 'Ev6-033':'Ev6#34','Ev6-035':'Ev6#36',
 'Nr3-021':'-','Nr3-022':'-','Nr3-023':'-','Rr4-015':'Rb4#19'
}
assert.deepEqual(foco,Object.keys(mapas).sort())
const controles={'Cv2-020':'Cb2#20','Cv2-022':'Cb2#22','Cv4-015':'Cb4#14','Cv4-018':'Cb4#16'}
function fila(k,p){
 const lado=d=>p==='-'?'-':t.get(p.split('#')[0]+'#'+(+p.split('#')[1]+d))??'-'
 assert(hay(k,'65')&&(p==='-'||t.has(p)))
 return {lugar:k,antes:val(k,-1),RRC:val(k),despues:val(k,1),conf:m[k].confidence??'NA',
  cotejo:p==='-'?'sin asignar':k==='Bb3-036'||k==='Rr4-015'?'probable':'propuesto',
  campo:p,previoT:lado(-1),T:lado(0),siguienteT:lado(1)}
}
const filas=foco.map(k=>fila(k,mapas[k]))
const controlesC=Object.entries(controles).map(([k,p])=>fila(k,p))
assert.equal(filas.filter(r=>r.RRC==='600.65').length,11)
assert.equal(filas.filter(r=>r.RRC==='600.65'&&/^600\.0*65$/.test(r.T)).length,3)
assert(controlesC.every(r=>r.RRC==='65'&&/^0*64h?$/.test(r.T)))
tabla('cotejo65',filas)
tabla('controlesCb',controlesC)

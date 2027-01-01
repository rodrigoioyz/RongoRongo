'use strict'
// B1010. node brechas/externos063.cjs cotejo [--verificar]
const {keys,m,val,tabla,assert}=require('./basesAccion.cjs')
const {leer}=require('../cotejo/base')
const T=JSON.parse(leer('tablets.json'))
const fuera=keys.filter(k=>!'ABCE'.includes(k[0]))
const grupos=fuera.filter(k=>val(k).split('.').includes('63'))
const sitios=[...new Set(fuera.map(k=>k[0]))]
const resumen=sitios.map(s=>{
 const a=grupos.filter(k=>k[0]===s)
 return {soporte:s,total:fuera.filter(k=>k[0]===s).length,con63:a.length,
  solo63:a.filter(k=>val(k)==='63').length,con256y63:a.filter(k=>val(k).split('.').includes('256')).length,
  confianza4o5:a.filter(k=>m[k].confidence>=4).length}
})
assert.deepEqual([keys.length,fuera.length,sitios.length,grupos.length],[11862,8117,22,52])
assert.equal(resumen.filter(r=>r.con63).length,11)
assert(grupos.filter(k=>val(k)==='63').every(k=>m[k].confidence==null||m[k].confidence===1))
// Correspondencias revisadas manualmente por la secuencia vecina en T.
// Las posiciones cuentan campos separados por guiones desde 1.
const cotejo={
 'Hr7-038':['Hr7',36,'22bf.343'],'Pr7-007':['Pr7',6,'22bfy.343'],
 'Qr7-025':['Qr7',21,'22bfy?.243'],'Sv3-018':['Sa2',15,'22f.243']
}
const filas=grupos.map(k=>{
 const g=val(k),partido=g==='256.63'&&val(k,-1)==='22f'
 const tipo=partido?'separado':g==='22f.256.63'?'unido':'otro'
 const izq=Array.from({length:5},(_,i)=>val(k,i-5-Number(partido))).join(' ')
 const der=Array.from({length:8},(_,i)=>val(k,i+1)).join(' ')
 const fila={id:k,grupo:g,confianza:m[k].confidence??'NA',previo:val(k,-1),tipo,izq,der,
   campoT:'-',formaT:'-',entornoT:'-'}
 if(cotejo[k]){
  const [l,n,esperado]=cotejo[k],seq=T[l[0]][l].split('-')
  assert.equal(seq[n-1],esperado)
  fila.campoT=l+'#'+n
  fila.formaT=seq[n-1]
  fila.entornoT=seq.slice(n-3,n+3).join(' ')
 }
 return fila
})
const centros=filas.filter(r=>r.tipo!=='otro')
const paralelos=centros.filter(a=>centros.some(b=>b.id!==a.id&&a.izq===b.izq&&a.der===b.der))
assert.equal(centros.length,5)
assert.deepEqual(paralelos.map(a=>a.id),['Hr7-038','Pr7-007','Qr7-025'])
assert(!paralelos[0].izq.includes('-')&&!paralelos[0].der.includes('-'))
tabla('soportes063',resumen)
tabla('externos063',filas)

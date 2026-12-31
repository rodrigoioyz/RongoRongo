'use strict'
// B802. Revisar el inventario completo de RRC sin imponer las equivalencias de T.
const {tabla,assert}=require('./base.cjs')
const {keys,val,key,m}=require('./basesAccion.cjs')
const filas=[],resultados=[]
for(const k of keys){
 const centro=val(k),d=val(k,1)
 if(centro.split('.').at(-1)!=='74')continue
 const confianza=m[k].confidence??'NA'
 filas.push({k,antes:val(k,-1),centro,confianza,refDer:key(k,1),derecha:d,
   confianzaDer:m[key(k,1)]?.confidence??'NA',disponible:+(d!=='-'&&d!=='?'),
   confianzaCentro3:+(confianza!=='NA'&&confianza>=3)})
}
for(const filtro of ['todos','centro3']){
 const muestra=filas.filter(t=>filtro==='todos'||t.confianzaCentro3)
 for(const centro of ['*','600.6.74','600.w.74','200.74','226.74','10.290.55.74','74.74']){
  const a=muestra.filter(t=>centro==='*'||t.centro===centro),b=a.filter(t=>t.disponible)
  const refs=d=>b.filter(t=>t.derecha===d).map(t=>t.k)
  resultados.push({filtro,centro,n:a.length,disponibles:b.length,
   sig4:refs('4').length,sig50:refs('50').length,
   otrosCon4:b.filter(t=>t.derecha.startsWith('4.')).length,
   refs4:refs('4').join(',')||'-',refs50:refs('50').join(',')||'-'})
 }
}
assert.deepEqual(filas.filter(t=>t.derecha==='4').map(t=>t.k),['Av7-012','Bb11-011','Rr7-025','Sr1-010'])
assert.deepEqual(filas.filter(t=>t.derecha==='50').map(t=>t.k),['Bb3-004','Rv5-018'])
tabla('revision74',resultados)
tabla('archivo74',filas)

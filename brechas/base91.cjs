'use strict'
// B1091. Control exploratorio de los tres marcos de 003 que quedan sin las líneas de partida.
// node brechas/base91.cjs cotejo [--verificar]
const {datos,ed,semilla,tabla,assert}=require('./marcas85.cjs')
const {continuo}=require('./intervalos85.cjs')
const {construir,evaluar,compone}=require('./unLugar91.cjs')
const controles=evaluar(construir(datos.RRC.map(continuo),6,2,0),1).filter(v=>v.serie&&v.x==='3')
assert.equal(controles.length,3)
assert(controles.every(v=>!v.dif&&/ 200 6u? _ /.test(v.marco)))
const registros=[],totales=[]
for(const c of ed){
 const filas=[]
 for(const L of datos[c]){
  const a=continuo(L)
  for(const [i,t] of a.entries()){
   if(semilla(t.id)||a[i-1]?.f!=='3')continue
   // Las formas se mantienen separadas. En las capas numéricas solo se observa 6.
   const n=t.f==='200'&&['6','6u'].includes(a[i+1]?.f)?2:t.f==='306'?1:0
   if(!n)continue
   const fin=a[i+n-1],sig=a[i+n],iz=a.slice(Math.max(0,i+n-6),i+n).map(v=>v.f)
   const dist=compone(iz,'3')
   const previa=dist!=='-'?'dos':iz.length===6?'una':'incompleto'
   const post=sig?+(sig.f==='3'):'?'
   const base=a.slice(i,i+n).map(v=>v.f).join(' ')
   const tramo=L.slice(L.findIndex(v=>v.ref===a[i-1].ref),L.findIndex(v=>v.ref===(sig||fin).ref)+1)
   filas.push({c,base,previa,dist,post,inicio:t.ref,fin:fin.ref,enGrupo:+(t.ref===fin.ref),
    siguiente:sig?.f??'?',mismaUnion:post===1?+(fin.ref===sig.ref):'-',iz:iz.join(' '),
    grupos:tramo.map(v=>v.raw).join(' ')})
  }
 }
 registros.push(...filas)
 for(const base of new Set(filas.map(v=>v.base)))for(const previa of ['dos','una','incompleto']){
  const b=filas.filter(v=>v.base===base&&v.previa===previa)
  if(!b.length)continue
  totales.push({c,base,previa,con3:b.filter(v=>v.post===1).length,otra:b.filter(v=>v.post===0).length,
   sinDato:b.filter(v=>v.post==='?').length,soportes:[...new Set(b.map(v=>v.inicio[0]))].sort().join('')})
 }
}
const r=registros.filter(v=>v.c==='RRC'&&v.previa==='dos'&&v.base!=='306')
assert.equal(r.length,8)
assert(r.every(v=>v.post===1))
tabla('bases91',registros)
tabla('totalBases91',totales)

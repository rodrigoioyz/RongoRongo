'use strict'
// B810. Prueba exploratoria tras observar los dos dibujos de RRC.
const {grupos,es,ediciones}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const {keys,val,key,m}=require('./basesAccion.cjs')
const totales=[],fichas=[],abiertos=[],fuentes=[]
for(const k of keys){
 const v=d=>val(k,d)
 const x=v(0)
 if(!['4','50'].includes(x)||['-','?'].includes(v(1)))continue
 const y=v(1),p=y.split('.')
 const estricto=/^[0-9]+\.3$/.test(y)
 const variante=/^[0-9]+[a-zA-Z]*\.3[a-zA-Z]*$/.test(y)
 const final=p.length>=2&&/^3[a-zA-Z]*$/.test(p.at(-1))
 fichas.push({ref:k,x,izq:v(-1),der:y,refDer:key(k,1),conf:m[key(k,1)]?.confidence??'NA',
  despues:v(2),estricto:+estricto,variante:+variante,final:+final})
}
for(const tipo of ['estricto','variante','final'])for(const x of ['4','50']){
 const a=fichas.filter(t=>t.x===x)
 const g=a.filter(t=>t[tipo])
 totales.push({c:'RRC',tipo,x,total:a.length,casos:g.length,refs:g.map(t=>t.ref).join(',')||'-'})
}
for(const c of ediciones){
 for(const b of grupos(c))for(const [i,z] of b.entries()){
  if(!es(z))continue
  const y=b[i+1],q=b[i+2]
  if(!y||y.solo&&!q)continue
  const ult=y.solo?q.v[0]:y.v[1]
  const forma=y.solo?(q.solo?'X y 3':'X y 3.Y'):(y.v.length===2?'X.3':'X.3.Y')
  abiertos.push({c,ref:z.ref,x:z.x,izq:b[i-1]?.raw??'-',centro:z.raw,der:y.raw,der2:q?.raw??'-',
   segundo:ult,forma:ult===3?forma:'-'})
 }
 for(const x of [4,50]){
  const a=abiertos.filter(t=>t.c===c&&t.x===x),g=a.filter(t=>t.segundo===3)
  totales.push({c,tipo:'dos componentes',x,total:a.length,casos:g.length,refs:g.map(t=>t.ref).join(',')||'-'})
 }
}
for(const k of ['Bb3-005','Rv5-019','Hv11-054','Hv7-019','Pv8-055','Ar1-011']){
 for(const d of [-2,-1,0,1,2]){
  if(!m[key(k,d)])continue
  fuentes.push({centro:k,ref:key(k,d),d,grupo:val(k,d),conf:m[key(k,d)]?.confidence??'NA'})
 }
}
assert(fichas.every(t=>!t.estricto||t.variante&&t.final))
tabla('derecha003',totales)
tabla('derechaRRC',fichas)
tabla('dosComponentes',abiertos)
tabla('dibujos003',fuentes)

'use strict'
// B781. node brechas/quitarBrazo.cjs cotejo [--verificar]
const {bases,keys,m,val,todas,tabla}=require('./basesAccion.cjs')
const por=new Map()
for(const k of keys){
 if(!por.has(val(k)))por.set(val(k),[])
 por.get(val(k)).push(k)
}
const r=[],tablaPares=[],resumen=[]
const comparable=s=>s!=='-'&&!/(^|[.])(?:999|128|0|\?)(?:[.]|$)/.test(s)
for(const t of todas.filter(t=>t.tipo==='compuesto6')){
 const partes=t.forma.split('.'),k=t.grupo
 for(let j=0;j<partes.length;j++){
  if(partes[j]!=='6'||(partes[j-1]!==t.base&&partes[j+1]!==t.base))continue
  const forma=partes.filter((_,i)=>i!==j).join('.')
  const a=por.get(forma)||[]
  const datos={grupo:k,base:t.base,forma:t.forma,conf:t.conf,pos:j+1,queda:forma}
  const iguales=(q,d)=>comparable(val(k,d))&&val(k,d)===val(q,d)
  const n=d=>a.filter(q=>iguales(q,d)).length
  const ambos=a.filter(q=>iguales(q,-1)&&iguales(q,1))
  r.push({...datos,candidatos:a.length,otroObjeto:a.filter(q=>q[0]!==k[0]).length,
   igualIz:n(-1),igualDe:n(1),ambos:ambos.length})
  for(const q of a)if(iguales(q,-1)||iguales(q,1))tablaPares.push({...datos,par:q,
   izq:+iguales(q,-1),der:+iguales(q,1),entorno:[val(k,-1),val(k),val(k,1)].join(' '),
   entornoPar:[val(q,-1),val(q),val(q,1)].join(' ')})
 }
}
for(const base of bases){
 const a=r.filter(t=>t.base===base),n=f=>a.filter(f).length
 resumen.push({base,casos:a.length,formaExiste:n(t=>t.candidatos),enOtra:n(t=>t.otroObjeto),
  unLadoOAmbos:n(t=>t.igualIz||t.igualDe),dosLados:n(t=>t.ambos)})
}
tabla('quitarBrazo',resumen)
tabla('gruposSinBrazo',r)
if(tablaPares.length)tabla('coincidenBrazo',tablaPares)

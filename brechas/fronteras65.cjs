'use strict'
// B796. node brechas/fronteras65.cjs cotejo [--verificar]
const {keys,key,val,m,bases,tabla,assert}=require('./basesAccion.cjs')
const por=new Map()
for(const k of keys){
 const v=val(k)
 if(!por.has(v))por.set(v,[])
 por.get(v).push(k)
}
const apto=s=>s!=='-'&&!/(^|[.])(?:0|128|999|\?)(?:[.]|$)/.test(s)
const lista=[],pares=[],tipos=new Map()
const cero=s=>({cadena:s,sueltos:0,unidos:(por.get(s)||[]).length,pares:0,izquierda:0,derecha:0,dos:0})
for(const b of bases)for(const s of [b+'.65','65.'+b])tipos.set(s,cero(s))
const conf=k=>m[k]?.confidence??'NA'
const con=(k,n)=>[val(k,-1),[val(k),...(n===2?[val(k,1)]:[])].join(' '),val(k,n)].join(' | ')
for(const k of keys){
 const u=val(k),v=val(k,1),s=u+'.'+v
 if(!(u.split('.').at(-1)==='65'||v.split('.')[0]==='65')||!apto(u)||!apto(v))continue
 const otros=por.get(s)||[]
 if(!otros.length&&!tipos.has(s))continue
 if(!tipos.has(s))tipos.set(s,cero(s))
 const t=tipos.get(s)
 t.sueltos++
 lista.push({primero:k,segundo:key(k,1),forma:s,sueltos:con(k,2),conf1:conf(k),conf2:conf(key(k,1)),unidos:otros.length})
 for(const h of otros){
  if([k,key(k,1)].includes(h))continue
  const i=+(apto(val(k,-1))&&val(k,-1)===val(h,-1))
  const d=+(apto(val(k,2))&&val(k,2)===val(h,1))
  t.pares++;t.izquierda+=i;t.derecha+=d;t.dos+=i*d
  pares.push({forma:s,inicio:k,unido:h,conf:conf(h),iz:i,de:d,ambos:i*d,sueltos:con(k,2),juntos:con(h,1),
   previo2:+(apto(val(k,-2))&&val(k,-2)===val(h,-2)),siguiente2:+(apto(val(k,3))&&val(k,3)===val(h,2))})
 }
}
const dobles=pares.filter(x=>x.ambos)
assert.deepEqual(dobles.map(x=>x.inicio+' '+x.unido).sort(),['Cv2-019 Nr3-023','Hr2-003 Pr1-051'])
tabla('fronteras65',[...tipos.values()])
tabla('sueltos65',lista)
tabla('pares65',pares)
// Se conservan la segmentación y las letras de cada capa en campos comparables.
const {capas}=require('../signo028/base.cjs')
const sec=[]
for(const [c,linea,inicio,fin] of [
 ['T','Hr2',1,6],['T','Pr1',43,48],['D1','Hr2',1,6],['D1','Pr1',43,48],
 ['D2','Ha2',1,6],['D2','Pa1',44,48],['T','Cb2',17,23],['T','Na3',19,21],
 ['T','Ca4',7,11],['T','Cb7',15,19]]){
 const a=capas[c].find(([id])=>id===linea)[1]
 const v=a.filter(t=>t.k===1&&t.g>=inicio&&t.g<=fin).map(t=>t.raw)
 assert.equal(v.length,fin-inicio+1)
 sec.push({capa:c,linea,inicio,fin,serie:v.join(' ')})
}
tabla('paralelos65',sec)

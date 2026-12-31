'use strict'
// B783. node brechas/campo77.cjs cotejo [--verificar]
const {keys,val,m,tabla,assert}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
// Ancla sin utilizar el campo anterior. Se exige 77.34 o los dos campos exactos 77 y 34.
const casos=keys.filter(k=>val(k)==='77.34'||val(k)==='77'&&val(k,1)==='34')
const mapa={'Ar2-077':['Aa2',76],'Sv3-020':['Sa2',16],'Ev6-010':['Ev6',8],
 'Hv12-032':['Hv12',32],'Rv6-011':['Ra5',10]}
assert.deepEqual(casos,Object.keys(mapa).sort())
const lista=casos.map(k=>{
 const [id,g]=mapa[k]
 const r=Array.from({length:7},(_,d)=>val(k,d)),c=r.join('.').split('.').slice(0,7).join('.')
 const previo=k.slice(0,-3)+String(+k.slice(-3)-1).padStart(3,'0')
 const trans=d=>t.get(id+'#'+(g+d))||'-'
 return {ancla:k,previo,iz:val(k,-2),foco:val(k,-1),conf:m[previo].confidence??'NA',
  resto:r.join(' '),prefijo7:c,T:id+'#'+g,Tiz:trans(-1),Tfoco:trans(0),
  Tder:Array.from({length:7},(_,i)=>trans(i+1)).join(' ')}
})
tabla('campo77',lista)
const tras=keys.filter(k=>val(k)==='22f.256.63').map(k=>({iz:k,centro:val(k,1),
 der1:val(k,2),der2:val(k,3),der3:val(k,4),
 coincide:+(val(k,2)==='77.34'&&val(k,3)==='522'&&val(k,4)==='1.h')}))
tabla('campo22',tras)

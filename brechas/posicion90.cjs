'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1077. Cambiar la posición inicial propuesta para el segmento del Bastón.
// Z admite grupos con 076 integrado. Se excluye Z=076 suelto para no confundir
// la cola con otra intercalación. Se incluyen además los casos Y sin Z observable
// en una tabla independiente sobre las continuaciones de 430.076.
const g=t=>t.a.join('.'), filas=[],cuenta=[],continuaciones=[]
for(const c of ed){
 const r=[]
 for(const L of datos[c])for(const [i,t] of L.entries()){
  if(t.a.length<2||t.a.at(-1)!=='76')continue
  const y=L[i+1],q=L[i+2]
  if(!q||y.a.includes('76'))continue
  const con=+(g(q)==='76'),z=L[i+2+con]
  if(g(t)==='430.76'||(g(t)==='420.76'&&g(y)==='53.w')){
   continuaciones.push({c,inicio:t.ref,x:t.raw,y:y.raw,intercalado:con?q.raw:'-',z:z?.raw??'?',siguiente:z?L[i+3+con]?.raw??'?':'?'})
  }
  if(!z||g(z)==='76')continue
  r.push({c,inicio:t.ref,familia:familia(t.id),x:t.raw,y:y.raw,con,z:z.raw,fin:z.ref,despues:L[i+3+con]?.raw??'-',clave:g(y)+' _ '+g(z),xNum:g(t)})
 }
 for(const [alcance,A] of [['todos',r],['baston',r.filter(t=>t.familia==='I')],['fueraI',r.filter(t=>t.familia!=='I')]]){
  const W=[...agrupar(A,t=>t.clave).values()].filter(w=>new Set(w.map(z=>z.con)).size===2)
  cuenta.push({c,alcance,n:A.length,con:A.filter(t=>t.con).length,sin:A.filter(t=>!t.con).length,contrastes:W.length,conMismoInicio:W.filter(w=>[...agrupar(w,t=>t.xNum).values()].some(v=>new Set(v.map(u=>u.con)).size===2)).length})
  if(alcance==='todos')filas.push(...W.flat())
 }
}
tabla('posicion90',filas)
tabla('balance90',cuenta)
tabla('continuaciones90',continuaciones)

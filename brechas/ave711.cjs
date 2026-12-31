'use strict'
// B785. node brechas/ave711.cjs cotejo [--verificar]
const {keys,key,val,m,tabla,assert,familia}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
const v=(loc,d)=>{const [a,b]=loc.split('#');return t.get(a+'#'+(+b+d))||'-'}
const ds=[-2,-1,0,1,2]
const marco=keys.filter(k=>val(k,-2)==='600'&&val(k,2)==='600'&&val(k).split('.').includes('600'))
// Lugares asignados por el pasaje. No igualar los números de las dos ediciones.
const pos={'Gv8-020':'Gv8#22','Pr10-018':'Pr10#17','Qv1-013':'Qv1#12'}
assert.deepEqual(marco,Object.keys(pos).sort())
tabla('medio600',marco.map(k=>({
 lugar:k,lectura:ds.map(d=>val(k,d)).join(' '),conf:ds.map(d=>m[key(k,d)]?.confidence??'NA').join(' '),
 simetria:+(val(k,-1)===val(k,1)&&val(k,1)!=='-'),T:pos[k],lecturaT:ds.map(d=>v(pos[k],d)).join(' ')
})))
// Selección exploratoria por el final del grupo precedente. Se retienen los grupos sin sucesor.
const pez=s=>/(^|[.:;])71[01][a-zA-Z?]*$/.test(s)
const r=keys.filter(k=>pez(val(k))).map(k=>{
 const sig=val(k,1)
 return {lugar:k,familia:familia(k),anterior:val(k,-1),grupo:val(k),siguiente:sig,
  foco:sig==='600'?'600':['600.6','6.600'].includes(sig)?'con6':
    sig.split('.').includes('600')?'compuesto':sig==='-'?'final':'otro'}
})
tabla('ave711',r)
const u=campos.filter(c=>pez(v(c.loc,-1))&&/^60[06][a-zA-Z?]*$/.test(c.txt))
tabla('ave711T',u.map(c=>({lugar:c.loc,anterior:v(c.loc,-2),grupo:v(c.loc,-1),
 ave:c.txt,siguiente:v(c.loc,1)})))

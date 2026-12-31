'use strict'
// B800. B799 sugirió el vecino derecho. El barrido es exploratorio.
const {extraer,tabla,assert}=require('./base.cjs')
const {capas}=require('../signo028/base.cjs')
const {val}=require('./basesAccion.cjs')
const bases=[600,606,607], detalle=[],resumen=[],control=[]
const completo=(a,j)=>a[j]?.k===1&&a[j+a[j].n-1]?.g===a[j].g
for(const c of ['T','D1','D2']){
 const casos=[]
 for(const {id,a} of extraer(c,()=>true).tramos){
  for(let i=0;i<a.length;i++){
   const t=a[i],j=i+t.n
   if(!completo(a,i)||!completo(a,j))continue
   const z=a[j],fin=a[j-1]
   if(z.g!==t.g+1)continue
   if(!bases.includes(t.x)&&fin.x!==74)continue
   casos.push({capa:c,ref:id+'#'+t.g,grupo:t.raw,inicio:t.x,fin:fin.x,
     tipo:fin.x===74?'fin74':t.n===1?'solo':'otro',siguiente:z.raw,
     inicia4:+(z.x===4),aislado4:+(z.n===1&&z.x===4)})
  }
 }
 detalle.push(...casos)
 function contar(inicio,tipo,v){
  resumen.push({capa:c,inicio,tipo,n:v.length,inicia4:v.filter(t=>t.inicia4).length,
    aislado4:v.filter(t=>t.aislado4).length,ejemplos4:v.filter(t=>t.aislado4).map(t=>t.ref).join(',')||'-'})
 }
 for(const x of bases)for(const tipo of ['fin74','solo','otro'])
  contar(x,tipo,casos.filter(t=>t.inicio===x&&t.tipo===tipo))
 contar('todos','fin74',casos.filter(t=>t.fin===74))
 // Mantener los campos dudosos visibles como control, sin restaurarlos.
 const id=c==='D2'?'Qa9':'Qr9'
 const a=capas[c].find(t=>t[0]===id)[1]
 for(const t of a)if(t.g<=10&&t.k===1)control.push({capa:c,ref:id+'#'+t.g,grupo:t.raw})
}
for(const [k,n] of [['Qr9-004',6],['Ba10-007',6],['Av7-012',2],['Rr7-025',2],
 ['Bb11-011',2],['Qr8-041',2],['Qv3-033',2]]){
 for(let j=0;j<n;j++)control.push({capa:'RRC',ref:k.slice(0,-3)+String(Number(k.slice(-3))+j).padStart(3,'0'),grupo:val(k,j)})
}
assert(control.every(t=>t.grupo&&t.grupo!=='-'))
assert.deepEqual(detalle.filter(t=>t.capa==='T'&&t.fin===74&&t.aislado4).map(t=>t.ref).sort(),
 ['Ab7#11','Bv11#11','Rb7#26'])
tabla('ave74',resumen)
tabla('casos74',detalle)
tabla('controlQ9',control)

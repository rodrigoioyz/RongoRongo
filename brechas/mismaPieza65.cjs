'use strict'
// B799. node brechas/mismaPieza65.cjs cotejo [--verificar]
const {keys,val,bases,tabla,assert}=require('./basesAccion.cjs')
const {capas}=require('../signo028/base.cjs')
const filas=[],casos=[],letras=[]
for(const base of bases){
 const todo=[]
 for(const k of keys){
  const a=val(k).split('.')
  if(!a.includes(base))continue
  const pos=t=>a.some((x,i)=>x===t&&(a[i-1]===base||a[i+1]===base))
  for(const x of new Set(a.filter(v=>/^6[a-zA-Z]+$/.test(v))))letras.push({base,k,grupo:val(k),forma:x,adyacente:+pos(x)})
  for(const x of ['65','6'])if(pos(x))todo.push({base,pieza:k[0],linea:k.split('-')[0],k,grupo:val(k),componente:x,n:a.length,antes:val(k,-1),despues:val(k,1)})
 }
 for(const pieza of [...new Set(todo.map(r=>r.pieza))].sort()){
  const a=todo.filter(r=>r.pieza===pieza)
  const n=t=>a.filter(r=>r.componente===t).length
  const lineas=new Set(a.map(r=>r.linea))
  const ambas=[...lineas].filter(s=>new Set(a.filter(r=>r.linea===s).map(r=>r.componente)).size===2).length
  filas.push({base,pieza,con6:n('6'),con65:n('65'),lineasConAmbas:ambas})
  if(n('6')&&n('65'))casos.push(...a)
 }
}
assert.deepEqual([...new Set(casos.map(t=>t.pieza))],['A','C','R'])
assert(casos.every(r=>r.base==='600'&&(r.componente==='6'?r.n>2:r.n===2)))
assert.equal(filas.filter(r=>r.lineasConAmbas).length,0)
tabla('mismaPieza65',filas)
tabla('diezAves',casos)
tabla('letrasMano',letras)
const pasajes=[]
for(const [c,id,i,j] of [['T','Br5',21,28],['T','Bv3',34,38],['D2','Ba5',21,28],['D2','Bb3',32,36],['D2','Lb1',1,5]]){
 const a=capas[c].find(([s])=>s===id)[1].filter(t=>t.k===1&&t.g>=i&&t.g<=j)
 assert.equal(a.length,j-i+1)
 pasajes.push({c,id,i,j,cadena:a.map(t=>t.raw).join(' ')})
}
tabla('codosBL',pasajes)

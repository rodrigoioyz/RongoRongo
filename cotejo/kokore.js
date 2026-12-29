'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict')
// Regla C, out/review_checks.md §8. Los seis cortes interiores son los unicos admisibles.
const observado=[3,6,4,4,5,3,5]
function* ordenes(v){
 if(!v.length)yield []
 for(const x of new Set(v)){
  const a=v.slice()
  a.splice(a.indexOf(x),1)
  for(const resto of ordenes(a))yield [x,...resto]
 }
}
function offsets(v){
 const fin=v.map((_,i)=>v.slice(0,i+1).reduce((x,y)=>x+y,0)).slice(0,-1)
 const validos=[]
 for(let d=0;d<30;d++){
  const f=fin.map(x=>(x+d)%30)
  if([[5,10],[19,23]].every(([a,b])=>f.includes(a-1)&&f.includes(b)&&!f.some(x=>x>=a&&x<b)))validos.push(d)
 }
 return validos
}
const todo=[...ordenes(observado)].map(v=>({v,d:offsets(v)}))
assert.equal(todo.length,630)
function resumir(lista){
 const ok=lista.filter(t=>t.d.length)
 return {n:lista.length,libre:ok.length,fijo1:ok.filter(t=>t.d.includes(1)).length}
}
salida('kokore',{observado,d:offsets(observado),todos:resumir(todo),
 extremos:resumir(todo.filter(t=>t.v[0]===3&&t.v[6]===5)),aciertos:todo.filter(t=>t.d.length)})

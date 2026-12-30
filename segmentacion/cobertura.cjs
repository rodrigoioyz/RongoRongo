'use strict'
// Igualar cobertura entre matrices sin utilizar 076 para emparejar líneas.
const {D1,D2}=require('./matrices.cjs')
const {D1:primera,principal:segunda}=require('./externo.json')
const {prom,sum,red}=require('./modelo.cjs')
const assert=require('node:assert/strict')
function serie(g){return g.flat().map(Math.abs).filter(v=>v>0&&![76,128,999].includes(v))}
function similitud(a,b){
 const t=new Int32Array(b.length+1)
 for(const x of a){
  let vieja=0
  for(let j=1;j<=b.length;j++){
   const arriba=t[j]
   t[j]=x===b[j-1]?vieja+1:Math.max(t[j-1],arriba)
   vieja=arriba
  }
 }
 return 2*t[b.length]/(a.length+b.length)
}
const activos=m=>m.porLinea.filter(t=>t.v!==null)
const a=activos(primera),b=activos(segunda)
const pares=a.map(t=>{
 const f=serie(D1.find(([id])=>id===t.id)[1])
 const r=D2.filter(([id])=>id.startsWith(t.obj)).map(([id,g])=>({id,s:similitud(f,serie(g))})).sort((u,v)=>v.s-u.s)
 assert(r[0].s>r[1].s)
 const data=b.find(v=>v.id===r[0].id)
 return {id:t.id,otra:r[0].id,sim:red(r[0].s),rival:r[1].id,segunda:red(r[1].s),contraste:!!data,
  v1:t.v,v2:data?.v,b1:t.b,b2:data?.b}
})
const iguales=pares.filter(t=>t.contraste),ref=new Set(iguales.map(t=>t.otra))
assert.equal(ref.size,iguales.length)
function balance(f){
 const obj=[...new Set(f.map(t=>t.obj))].map(obj=>{
  const v=f.filter(t=>t.obj===obj)
  return {obj,familia:v[0].familia,v:prom(v.map(t=>t.v))}
 })
 const fam=[...new Set(obj.map(t=>t.familia))].map(k=>prom(obj.filter(t=>t.familia===k).map(t=>t.v)))
 return {lineas:f.length,positivos:sum(f.map(t=>t.b)),porLinea:red(prom(f.map(t=>t.v))),
  porObjeto:red(prom(obj.map(t=>t.v))),porFamilia:red(prom(fam))}
}
const uno=a.filter(t=>iguales.some(q=>t.id===q.id)),dos=b.filter(t=>ref.has(t.id))
const extra=b.filter(t=>!ref.has(t.id))
const ambas={D1:balance(uno),D2:balance(dos)}
console.log(JSON.stringify({ambas,todasD1:balance(a),todasD2:balance(b),sinT:balance(b.filter(t=>t.obj!=='T')),
 menor:Math.min(...pares.map(t=>t.sim)),mayorAlternativa:Math.max(...pares.map(t=>t.segunda)),
 pares,extra},null,2))

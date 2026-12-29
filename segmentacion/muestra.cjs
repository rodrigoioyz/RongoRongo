'use strict'
// Unir los campos solo para auditar resultados. La clave de los predictores es [L,R].
const assert=require('node:assert/strict')
const {bordes,fuente,hash}=require('./cotejoBordes.cjs')
const orden=fuente.trim().split('\n').map(row=>{
 const [n,s]=row.split(','),id='I'+Number(n.slice(2))
 const gs=s.split('-').flatMap((x,i)=>{
  const literal=x.replace(/^999[ht]?\.?/,'')
  if(!literal)return []
  const limpio=!/[?!()]|000/.test(literal)
  const tokens=literal.match(/\d{3}[A-Za-z]*/g)||[]
  const num=t=>Number(t.slice(0,3))
  const v=tokens.filter(t=>num(t)!==76)
  assert(!v.some(t=>num(t)===999))
  return [{id,k:i+1,limpio,literal,v,num:v.map(num),con76:tokens.some(t=>num(t)===76)}]
 })
 return {id,gs}
})
const estado=new Map(bordes.map(b=>[b.id+'#'+b.derecha,b]))
const clave=(id,k)=>id+'#'+k
const grupos=[],interiores=[],exclusiones=[],resumen=[]
for(const {id,gs} of orden){
 let colas=null,pasos=0,marcas=0
 const g=[],pl=[]
 for(const [i,t] of gs.entries()){
  const b=estado.get(clave(id,t.k))
  if(i){
   const h=gs[i-1]
   assert.equal(b.izquierda,h.k)
   assert.equal(b.quedanDos,Boolean(t.limpio&&h.limpio&&t.v.length&&h.v.length))
   if(!b.quedanDos||b.estado==='duda'){
    exclusiones.push([id,t.k,b.estado,b.estado==='duda'?'disputa':!b.legible?'duda de lectura':'flanco vacio'])
   }else{
    const l=h.v.at(-1),r=t.v[0]
    g.push({id,k:t.k,y:Number(b.estado==='comun'),l:h.num.at(-1),r:t.num[0],
     ll:l,rr:r,tras:t.con76,antes:h.con76,txt:[h.literal,t.literal]})
   }
  }
  // Las dudas rompen la secuencia. Un grupo 076 entero desaparece sin dejar testigo.
  if(!t.limpio||b?.estado==='duda'){colas=null;pasos=marcas=0}
  if(!t.limpio)continue
  if(colas&&b){pasos++;marcas+=Number(b.estado==='comun')}
  for(const [j,x] of t.num.entries()){
   if(colas)pl.push({id,l:colas,r:x,y:Number(marcas>0),pasos,marcas})
   colas=x;pasos=marcas=0
  }
 }
 grupos.push(g);interiores.push(pl)
 resumen.push({id,camposLegibles:gs.filter(t=>t.limpio).length,grupos:gs.length,
  elegibles:g.length,barras:g.filter(t=>t.y).length,plano:pl.length,
  fusionados:pl.filter(t=>t.pasos>1).length,dentro:pl.filter(t=>!t.pasos).length})
}
assert.equal(orden.length,14)
assert.equal(grupos.flat().length,1297)
assert.equal(grupos.flat().filter(g=>g.y).length,73)
assert.equal(grupos.flat().length+exclusiones.length,1635)
const conteos=a=>Object.fromEntries([...new Set(a)].sort().map(k=>[k,a.filter(x=>x===k).length]))
if(require.main===module)console.log(JSON.stringify({hash,resumen,
 motivos:conteos(exclusiones.map(t=>t[3])),exclusiones},null,2))
module.exports={grupos,interiores,orden,bordes,estado,clave}

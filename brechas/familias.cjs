'use strict'
const {T,extraer,loc,fmt,tabla,assert}=require('./base.cjs')
const {tres}=require('../variantes/literal.cjs')
const resultados=[],detalle=[],casos=[],resumen=[]
for(const c of ['T','D1','D2']){
let total=0
const capa=c==='T'?T:extraer(c,()=>true)
const ix=new Map(),pares=[],unicos=a=>[...new Set(a)].sort()
for(const r of capa.tramos){
 const a=r.a
 for(let i=0;i+1<a.length;i++){
  const b=a.slice(i,i+4)
  pares.push({k:b[0].x+'-'+b[1].x,union:+(b[0].g===b[1].g),r,i})
  if(b.length<4)continue
  total++
  const k=b.map(t=>tres(t.x)).join('-')
  if(!ix.has(k))ix.set(k,[])
  ix.get(k).push({r,i,b,patron:b.slice(1).map((t,j)=>+(t.g===b[j].g)).join('')})
 }
}
for(const [k,xs] of ix){
 const familias=unicos(xs.map(x=>x.r.f))
 if(familias.length<3)continue
 const xs0=xs[0].b,patrones=unicos(xs.map(x=>x.patron))
 const vetos=new Set(xs.flatMap(v=>v.b.map(loc)))
 const base={c,clave:k,distintas:new Set(xs0.map(t=>t.x)).size,veces:xs.length,familias:familias.join(','),
  patrones:patrones.join(','),todos101:+(patrones.join()==='101'),bordesLibres:+xs.every(({b})=>b[0].k===1&&b[3].k===b[3].n)}
 casos.push({...base,apariciones:xs.map(({b})=>loc(b[0])+' '+fmt(b)).join(' / ')})
 for(const fuera of [0,1]){
  const fila={...base,fuera}
  let disponibles=0
  for(let j=0;j<3;j++){
   const p=xs0[j].x+'-'+xs0[j+1].x
   const f=pares.filter(({k,r,i})=>k===p&&(!fuera||!familias.includes(r.f))&&
      !vetos.has(loc(r.a[i]))&&!vetos.has(loc(r.a[i+1])))
   const a=f.length,b=f.filter(v=>v.union).length
   fila['par'+(j+1)]=a?b+'/'+a:'-'
   if(a)disponibles++
   if(k==='306-003-028-095')for(const {r,i,union} of f){
    detalle.push({c,fuera,par:p,id:loc(r.a[i]),familia:r.f,union,contexto:fmt(r.a.slice(Math.max(0,i-1),i+3))})
   }
  }
  resultados.push({...fila,disponibles})
 }
}
const y=casos.filter(x=>x.c===c)
resumen.push({c,ventanas:total,tiras:ix.size,tresFamilias:y.length,
 unaAgrupacion:y.filter(x=>!x.patrones.includes(',')).length,
 dosPares:y.filter(x=>x.todos101).length,dosCompletos:y.filter(x=>x.todos101&&x.bordesLibres).length})
}
tabla('comparacion',resumen)
assert(resultados.some(x=>x.c==='T'&&x.clave==='306-003-028-095'&&x.fuera&&x.par1==='8/8'&&x.disponibles===1))
tabla('cuatro',casos)
tabla('fuera',resultados)
tabla('restantes',detalle)

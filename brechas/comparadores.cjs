'use strict'
const {T,extraer,loc,fmt,tabla,assert}=require('./base.cjs')
const {tres}=require('../variantes/literal.cjs')
const grupos=[],lugares=[],recurrentes=[],letras=[]
const miembros=a=>[...new Set(a.map(v=>v.f))].sort()
for(const c of ['T','D1','D2']){
 const capa=c==='T'?T:extraer(c,()=>true)
 const a=[]
 for(const r of capa.tramos){
  for(let i=0;i+4<=r.a.length;i++){
   const b=r.a.slice(i,i+4)
   if(!b.every((t,h)=>t.n===2&&t.k===1+h%2))continue
   assert(b[0].g===b[1].g&&b[2].g===b[3].g&&b[2].g===b[0].g+1)
   const numero=b.map(t=>tres(t.x))
   a.push({c,f:r.f,id:loc(b[0]),literal:fmt(b),numeros:numero.join('-'),
    iniciales:numero[0]+'-'+numero[2],fin:r.a[i+4]?.f||'?'})
  }
 }
 for(const nivel of c==='T'?['iniciales','numeros','literal']:['iniciales','numeros']){
  const ix=new Map()
  for(const t of a){
   if(!ix.has(t[nivel]))ix.set(t[nivel],[])
   ix.get(t[nivel]).push(t)
  }
  const v=[...ix].map(([k,z])=>({k,z,nf:miembros(z).length}))
  const objetivo=v.filter(u=>u.z.some(t=>t.numeros==='306-003-028-095'))
  const mayores=v.filter(u=>u.nf>=3)
  grupos.push({c,nivel,encuentros:a.length,tipos:v.length,unaFamilia:v.filter(u=>u.nf===1).length,
    dosFamilias:v.filter(u=>u.nf===2).length,tresOmas:mayores.length,maxFamilias:Math.max(...v.map(u=>u.nf)),
    clavesObjetivo:objetivo.length,maxObjetivo:Math.max(...objetivo.map(u=>u.nf))})
  for(const {k,z,nf} of v)if(nf>=2||objetivo.some(u=>u.k===k))
   recurrentes.push({c,nivel,clave:k,nf,encuentros:z.length,familias:miembros(z).join(','),sitios:z.map(t=>t.id).join(',')})
 }
 // Sensibilidad a omitir selectivamente las letras sin cambiar los cuatro números.
 if(c==='T')for(let mask=0;mask<16;mask++){
  const conservar=Array.from({length:4},(_,j)=>!!(mask&(1<<j)))
  const ix=new Map()
  for(const t of a){
   const u=t.literal.split(/[ .]/),v=t.numeros.split('-')
   assert.equal(u.length,4)
   const clave=u.map((x,j)=>conservar[j]?x:v[j]).join('-')
   if(!ix.has(clave))ix.set(clave,[])
   ix.get(clave).push(t)
  }
  const grupos=[...ix.values()],objetivo=grupos.filter(z=>z[0].numeros==='306-003-028-095')
  letras.push({conservar:conservar.map(v=>v?'L':'N').join(''),tipos:ix.size,
   dosOmas:grupos.filter(z=>miembros(z).length>=2).length,tresOmas:grupos.filter(z=>miembros(z).length>=3).length,
   formasObjetivo:objetivo.length,maxObjetivo:Math.max(...objetivo.map(z=>miembros(z).length))})
 }
 lugares.push(...a.filter(x=>x.iniciales==='306-028'))
}
assert.equal(lugares.filter(t=>t.c==='T'&&t.numeros==='306-003-028-095').length,4)
tabla('letrasPosicion',letras)
tabla('dosCampos',grupos)
tabla('mismasIniciales',lugares)
tabla('recurrentes',recurrentes)

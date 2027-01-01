'use strict'
// B1000. La lista de gestos y las referencias locales proceden de dos tablas ya publicadas.
const {L,voz,hh}=require('./rastroHoi.cjs'),{tabla,assert}=require('./base.cjs')
const {filas}=require('./pronosticos256.cjs'),{leer}=require('./calcosMoko.cjs')
const referencias=leer('referencias074').filter(a=>a[0]==='RRC')
const f=x=>+x.toFixed(4),señal={P:hh,C:w=>voz(w).split(' ').includes('toki'),D:w=>voz(w).split(' ').includes('iri')}
const clases=Object.keys(señal)
const indices=(a,test)=>a.flatMap((v,i)=>test(v)?[i+1]:[])
const casos=[],locales=[]
for(const {id,g,y} of L.RRC.filter(d=>d.id[0]!=='C')){
 const anclas=referencias.filter(t=>t[1]===id).map(a=>({ref:a[2],i:g.findIndex(t=>t.ref===a[2])+1,j:+a[4]}))
 const A=[{ref:'inicio',i:0,j:0},...anclas,{ref:'fin',i:g.length+1,j:y.length+1}]
 assert(A.every((a,j)=>!j||a.i>A[j-1].i&&a.j>A[j-1].j))
 const W=Object.fromEntries(clases.map(k=>[k,indices(y,señal[k])]))
 for(const [i,t] of g.entries()){
  const j=A.findIndex(a=>a.i>i+1),a=A[j-1],b=A[j]
  const q=a.j+(i+1-a.i)*(b.j-a.j)/(b.i-a.i)
  const u={id,t,i:i+1,q,W,y,a,b,lineal:t.W,anclas:+(a.i>0)+ +(b.i<=g.length)}
  locales.push(u)
  if(t.xs.includes(256)){
   const s=filas.find(o=>o.ref===t.ref)
   assert(s&&a.i!==i+1)
   casos.push({...s,...u})
  }
 }
}
assert.equal(casos.length,63)
const local=(t,k,q='q',r=1)=>t.W[k].filter(w=>Math.abs(w-t[q])<=r+1e-6)
const unicos=(l,k,q,r)=>{
 let n=0
 for(const id of new Set(l.map(t=>t.id))){
  const a=l.filter(t=>t.id===id).sort((u,v)=>u[q]-v[q])
  let j=0
  for(const w of a[0].W[k]){
   while(j<a.length&&a[j][q]<w-r-1e-6)j++
   if(j<a.length&&Math.abs(w-a[j][q])<=r+1e-6){n++;j++}
  }
 }
 return n
}
module.exports={locales,casos,local,señal,clases,unicos}
if(require.main===module){
 const F=casos.map(t=>{
  const {ref,id,raw,n,simple,unico,clase,cod,q,anclas,a,b,y,W}=t
  const borde=z=>z.ref+'@'+z.j
  return {id,ref,n,raw,unico,simple,clase,cod,anclas,antes:borde(a),despues:borde(b),q:f(q),lineal:t.lineal,
   ...Object.fromEntries(clases.map(k=>['linea'+k,W[k].join(' ')||'-'])),...Object.fromEntries(clases.map(k=>['local'+k,local(t,k).join(' ')||'-'])),
   voz:y.flatMap((w,i)=>Math.abs(i+1-q)<=1+1e-6?[(i+1)+'='+voz(w)]:[]).join(' / ')||'-'}
 })
 const B=[]
 for(const via of ['clase','cod'])for(const zona of ['total','A','B','E','simple','dosAnclas','conf4']){
  const z=casos.filter(t=>t.unico&&(zona==='total'||t.muestra===zona||zona==='simple'&&t.simple||zona==='dosAnclas'&&t.anclas===2||zona==='conf4'&&+t.conf>=4))
  for(const tipo of [...clases,'X'])for(const q of ['q','lineal'])for(const r of [1,2])for(const k of clases){
   const l=z.filter(t=>t[via]===tipo)
   const ac=l.filter(t=>local(t,k,q,r).length)
   B.push({via,zona,tipo,q,r,k,n:l.length,lineas:new Set(l.map(t=>t.id)).size,techo:l.filter(t=>t.W[k].length).length,ac:ac.length,unicos:unicos(l,k,q,r),refs:ac.map(t=>t.ref).join(' ')||'-'})
  }
 }
 tabla('cruce256',F)
 tabla('saldos256',B)
}

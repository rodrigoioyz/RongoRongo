'use strict'
// B823. Un mismo componente escrito aparte o al final de un grupo.
const {tabla,assert}=require('./base.cjs')
const {series,ok,ed}=require('./tercera003.cjs')
function forma(c,t){
 if(!t||!ok(t.x))return null
 return c==='RRC'?t.raw.split('.')[t.k-1]:String(t.x)
}
function margen(c,a,i,b,j,d){
 let n=0
 while(forma(c,a[i+=d])&&forma(c,a[i])===forma(c,b[j+=d]))n++
 return n
}
module.exports={forma}
if(require.main===module){
const casos=[],res=[]
for(const c of ed){
 const solo=[],unido=[]
 for(const [id,a] of series(c))for(const [i,t] of a.entries()){
  if(forma(c,t)==='3'&&t.k===t.n)(t.n===1?solo:unido).push({id,a,i,t})
 }
 const pares=[]
 for(const p of solo)for(const q of unido){
  if(p.id[0]===q.id[0])continue
  const l=margen(c,p.a,p.i,q.a,q.i,-1)
  if(l<2)continue
  const r=margen(c,p.a,p.i,q.a,q.i,1)
  if(r<2)continue
  pares.push({c,suelto:p.t.ref,unido:q.t.ref,grupo:q.t.raw,l,r,n:l+r+1,
   inicio1:p.a[p.i-l].ref,fin1:p.a[p.i+r].ref,inicio2:q.a[q.i-l].ref,fin2:q.a[q.i+r].ref,
   componentes:p.a.slice(p.i-l,p.i+r+1).map(t=>forma(c,t)).join(' ')})
 }
 casos.push(...pares)
 res.push({c,suelto:solo.length,unido:unido.length,pares2:pares.length,
  pares4:pares.filter(t=>t.l>=4&&t.r>=4).length,max:Math.max(0,...pares.map(t=>t.n))})
}
assert(casos.some(t=>t.c==='RRC'&&t.suelto==='Pr1-026'&&t.l>=16&&t.r>=16))
tabla('separacion3',casos)
tabla('margen3',res)
}

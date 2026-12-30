'use strict'
const {T,indice,loc,fmt,tabla,frac,assert}=require('./base.cjs')
const objetos=Object.keys(T.piezas).sort()
const pares=objetos.flatMap(a=>objetos.filter(b=>a<b).map(b=>a+b))
function bloques(n){
 const d=indice(T.tramos,n),vistos=new Set(),lista=[]
 for(const grupo of d.values())for(const u of grupo)for(const v of grupo){
  const par=u.r.o+v.r.o
  if(u.r.o>=v.r.o)continue
  const a=u.r.a,b=v.r.a
  let i=u.i,j=v.i,l=n
  while(i>0&&j>0&&a[i-1].x===b[j-1].x){i--;j--;l++}
  const nombre=loc(a[i])+'|'+loc(b[j])
  if(vistos.has(nombre))continue
  vistos.add(nombre)
  while(i+l<a.length&&j+l<b.length&&a[i+l].x===b[j+l].x)l++
  const A=a.slice(i,i+l),B=b.slice(j,j+l)
  assert(A.every((x,k)=>x.x===B[k].x))
  lista.push({par,A,B})
 }
 return lista.sort((x,y)=>x.par<y.par?-1:x.par>y.par?1:y.A.length-x.A.length)
}
function matriz(){
 const filas=[]
 for(const n of [5,6,8]){
  const tramos=bloques(n)
  for(const par of pares){
   const b=tramos.filter(t=>t.par===par),a0=T.piezas[par[0]],a1=T.piezas[par[1]]
   const a=new Set(b.flatMap(t=>t.A.map(loc))).size,c=new Set(b.flatMap(t=>t.B.map(loc))).size
   filas.push({n,par,tramos:b.length,max:b[0]?.A.length||0,comun1:a,total1:a0.total,proporcion1:frac(a,a0.total),
    comun2:c,total2:a1.total,proporcion2:frac(c,a1.total),coberturaConjunta:frac(a+c,a0.total+a1.total)})
  }
  if(n===6)tabla('tramos',tramos.map(({par,A,B})=>({par,n:A.length,desde1:loc(A[0]),hasta1:loc(A.at(-1)),
   desde2:loc(B[0]),hasta2:loc(B.at(-1)),texto1:fmt(A),texto2:fmt(B)})))
 }
 assert.equal(filas.length,273)
 tabla('red',filas)
}
if(require.main===module)matriz()
module.exports={bloques}

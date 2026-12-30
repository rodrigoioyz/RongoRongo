'use strict'
const {capas,clases,loc,guardar,assert}=require('./base.cjs')
const r=[],tiras=[],pares=[]
for(const c of clases)for(const letra of (c==='T'?[0,1]:[0])){
 const m=new Map()
 for(const [id,a] of capas[c])for(let i=0;i+4<=a.length;i++){
  const w=a.slice(i,i+4)
  if(w.some(t=>!t.x))continue
  const k=w.map(t=>letra?t.f:t.x).join('.')
  if(!m.has(k))m.set(k,[])
  m.get(k).push({id,i,ref:loc(a[i])})
 }
 const lineas=o=>capas[c].map(([id])=>id).filter(id=>id.startsWith(o))
 const A=lineas('A'),Q=lineas('Q')
 assert.equal(A.length*Q.length,288)
 for(const [k,d] of m)for(const a of d.filter(t=>t.id[0]==='A'))for(const q of d.filter(t=>t.id[0]==='Q')){
  tiras.push({c,letra,A:a.id,Q:q.id,k,total:d.length,a:a.ref,q:q.ref,i:a.i,j:q.i})
 }
 for(const tope of [2,3,4,5,Infinity]){
  let una=0,dos=0,invertido=0
  for(const id of A)for(const id2 of Q){
   const filas=tiras.filter(t=>t.c===c&&t.letra===letra&&t.A===id&&t.Q===id2&&t.total<=tope)
   let par=0,inv=0
   for(const u of filas)for(const v of filas){
    if(u.k===v.k||v.i-u.i<4||Math.abs(v.j-u.j)<4)continue
    par++
    if(u.j>v.j)inv++
    pares.push({c,letra,tope,A:id,Q:id2,tira1:u.k,tira2:v.k,dA:v.i-u.i,dQ:v.j-u.j})
   }
   una+=+(filas.length>0);dos+=+(par>0);invertido+=+(inv>0)
  }
  r.push({c,letra,tope,total:288,una,dos,invertido})
 }
}
guardar('orden',r)
guardar('tiras',tiras)
guardar('pares',pares)

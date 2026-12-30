'use strict'
const {assert,bases,lista,agrupar,tsv}=require('./base.cjs')
const {holm}=require('./contacto.cjs')
const {red}=require('./transferencia.cjs')
function C(n,k){
 if(k<0||k>n)return 0n
 let x=1n
 for(let j=1;j<=Math.min(k,n-k);j++)x=x*BigInt(n+1-j)/BigInt(j)
 return x
}
const num=(a,b)=>Number(a)/Number(b)
function exacta(datos,fn){
 let grandes=[1n],total=1n,esperado=0,obs=0,informativos=0
 const por=[]
 for(const [id,a] of agrupar(datos,fn)){
  const n=a.length,k=a.filter(t=>!t.simple).length,f=a.filter(t=>t.y).length,
   x=a.filter(t=>t.y&&!t.simple).length
  if(!f||n===f)continue
  por.push({id,n,f,k,x})
  const w=Array.from({length:f+1},(_,j)=>C(k,j)*C(n-k,f-j))
  const d=C(n,f)
  assert.equal(w.reduce((s,v)=>s+v,0n),d)
  const nuevo=Array(grandes.length+f).fill(0n)
  grandes.forEach((v,i)=>w.forEach((q,j)=>nuevo[i+j]+=v*q))
  grandes=nuevo;total*=d;esperado+=k*f/n;obs+=x
  informativos+=+(k>0&&k<n)
 }
 assert.equal(grandes.reduce((s,v)=>s+v,0n),total)
 assert(grandes[obs]>0n)
 const inf=grandes.slice(0,obs+1).reduce((s,v)=>s+v,0n)
 const sup=grandes.slice(obs).reduce((s,v)=>s+v,0n)
 const doble=2n*(inf<sup?inf:sup)
 const suma=fn=>por.reduce((s,t)=>s+fn(t),0)
 return {n:suma(t=>t.n),f:suma(t=>t.f),union_f:obs,union_lisa:suma(t=>t.k-t.x),
  esperado:red(esperado),informativos,p:num(doble<total?doble:total,total),por}
}
function serie(a,fn=t=>t.o){
 const r=bases.map(base=>({base,...exacta(a.filter(t=>t.base===base),fn)}))
 holm(r)
 return r
}
const pieza=serie(lista),linea=serie(lista,t=>t.id),sinCopias=serie(lista.filter(t=>!['HPQ','GK'].includes(t.familia)))
const salida={pieza,linea,sinCopias}
if(process.argv.includes('--tabla')){
 const filas=pieza.map(({por,...t},i)=>({...t,holm_linea:linea[i].holm,holm_sin_copias:sinCopias[i].holm}))
 console.log(tsv(Object.keys(filas[0]),filas))
}else console.log(JSON.stringify(salida,null,1))

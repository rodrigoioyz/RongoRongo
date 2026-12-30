'use strict'
const {cargar,cos,agrupar,media,red}=require('./trazos.cjs')
const assert=require('node:assert/strict')
const {todos}=cargar(process.argv[2])
let seed=636
function azar(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
function barajar(a){
 const v=a.slice()
 for(let i=v.length-1;i>=1;i--){
  const j=Math.floor(azar()*(i+1)),x=v[i]
  v[i]=v[j];v[j]=x
 }
 return v
}
function conjunto(a,f,u){
 const b=f.slice(0,3)
 const datos=a.filter(t=>t.forma===f||t.forma===b)
 return [...agrupar(datos,t=>t.o)].map(([o,g])=>{
  const y=g.map(t=>+(t.forma===f)),p=y.reduce((n,v)=>n+v,0)
  return {o,g,y,p,n:y.length-p}
 }).filter(t=>Math.min(t.p,t.n)>=u)
}
// Una fila por dibujo de prueba. Las columnas son semejanzas con cada dibujo de aprendizaje.
function preparar(g,i,j,k){
 const a=g[i],b=g[j],otro=k==='b'?'f':'b'
 const filas=b.g.map(t=>{
  const v=Float64Array.from(a.g,r=>cos(r[k],t[otro]))
  return {v,sum:v.reduce((s,x)=>s+x,0)}
 })
 const scores=new Float64Array(b.g.length)
 function auc(yy){
  const y=yy[i],z=yy[j]
  for(let h=0;h<filas.length;h++){
   const {v,sum}=filas[h]
   let p=0
   for(let l=0;l<v.length;l++)if(y[l])p+=v[l]
   scores[h]=p/a.p-(sum-p)/a.n
  }
  let r=0
  for(let h=0;h<z.length;h++)if(z[h])
   for(let l=0;l<z.length;l++)if(!z[l])r+=1+Math.sign(scores[h]-scores[l])
  return r/(2*b.p*b.n)
 }
 return {entrena:a.o,evalua:b.o,serie:k,auc}
}
function prueba(a,f,u,perm=false,detalle=false){
 const g=conjunto(a,f,u)
 if(g.length<2)return null
 const y=g.map(t=>t.y),p=[]
 for(let i=0;i<g.length;i++)for(let j=0;j<g.length;j++)if(i!==j)
  for(const k of ['b','f'])p.push(preparar(g,i,j,k))
 const observar=yy=>media(p.map(t=>t.auc(yy)))
 const real=observar(y),dir=k=>media(p.filter(t=>t.serie===k).map(t=>t.auc(y)))
 const res={forma:f,por:g.map(t=>[t.o,t.n,t.p]),auc:red(real),bf:red(dir('b')),fb:red(dir('f'))}
 if(perm){
  let ge=0
  for(let i=0;i<4999;i++)if(observar(y.map(barajar))>=real-1e-12)ge++
  Object.assign(res,{ge,cola:(ge+1)/5000})
 }
 if(detalle)res.detalle=p.map(t=>[t.entrena,t.evalua,t.serie,red(t.auc(y))])
 return res
}
const formas=[...new Set(todos.filter(t=>t.suf).map(t=>t.forma))].sort()
const validos=formas.filter(f=>conjunto(todos,f,1).length>1)
const datos=validos.map(f=>prueba(todos,f,1,true,true))
const porP=datos.slice().sort((a,b)=>a.cola-b.cola)
let last=0
porP.forEach((t,i)=>{
 last=Math.max(last,Math.min(1,(datos.length-i)*t.cola))
 t.holm=red(last);t.pasa=last<=.05+1e-12&&t.auc>.5&&t.bf>.5&&t.fb>.5
})
const sinEr2=todos.filter(t=>!/^Er02-00[12]$/.test(t.ref))
const simples=todos.filter(t=>t.simple)
const control=(a,u)=>datos.map(t=>prueba(a,t.forma,u)).filter(Boolean)
const balance=d=>({n:d.length,media:red(media(d.map(t=>t.auc))),bf:red(media(d.map(t=>t.bf))),fb:red(media(d.map(t=>t.fb)))})
const dobles=control(todos,2),aislados=control(simples,1),sinError=control(sinEr2,1)
const salida={principal:balance(datos),mayorMuestra:balance(dobles),simples:balance(aislados),sinEr2:balance(sinError),
 destacan:datos.filter(t=>t.pasa).map(t=>t.forma),datos,dobles,aislados,sinError,
 sinContraste:formas.filter(f=>!validos.includes(f)).map(f=>[f,conjunto(todos,f,1).map(t=>t.o).join('')])}
assert.equal(salida.datos.length+salida.sinContraste.length,formas.length)
if(process.argv.includes('--sitios')){
 const ids=new Set([...validos,...validos.map(f=>f.slice(0,3))])
 console.log(['id\tforma\tsimple',...todos.filter(t=>ids.has(t.forma)).map(t=>[t.ref,t.forma,t.simple].join('\t'))].join('\n'))
}else console.log(JSON.stringify(salida))

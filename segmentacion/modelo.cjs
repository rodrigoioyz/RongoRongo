'use strict'
// Cada fila recibida por preparar contiene SOLO l, r, y. Se preserva la partición
// por línea. Un pliegue es toda una línea o toda una sección.
const assert=require('node:assert/strict')
const sum=a=>a.reduce((x,y)=>x+y,0),prom=a=>a.length?sum(a)/a.length:null
const red=(x,d=10)=>x===null?null:Number(x.toFixed(d))
const lados=a=>a.map(f=>f.map(({l,r,y})=>({l,r,y})))
const logit=p=>Math.log(p/(1-p))
function preparar(datos,partir=i=>i) {
 const ids=new Map()
 const num=x=>{if(!ids.has(x))ids.set(x,ids.size);return ids.get(x)}
 const casos=datos.map((f,i)=>f.map(t=>{
  assert.deepEqual(Object.keys(t).sort(),['l','r','y'])
  return {L:num('L'+t.l),R:num('R'+t.r),par:num('P'+t.l+'/'+t.r),f:partir(i),y:t.y}
 }))
 const n=ids.size
 const fijo=()=>({cnt:new Int32Array(n),s:0,b:0})
 const nuevo=()=>new Int32Array(n)
 const global=fijo(),fold=[...new Set(casos.flat().map(t=>t.f))].map(()=>fijo())
 const marcas=casos.map(f=>f.map(t=>t.y))
 for(const f of casos)for(const t of f){
  for(const c of [global,fold[t.f]]){
   c.s++;c.b+=t.y
   c.cnt[t.L]++;c.cnt[t.R]++;c.cnt[t.par]++
  }
 }
 for(const g of fold){
  g.r=(global.b-g.b)/(global.s-g.s)
  g.prior=logit(g.r)
  assert(g.r>0&&g.r<1)
 }
 // El número de marcas se conserva por línea en todas las rotaciones.
 function estimar(etiquetas=marcas,extra=true){
  const all=nuevo(),por=fold.map(nuevo)
  for(let i=0;i<casos.length;i++){
   const f=casos[i],yy=etiquetas[i]
   for(let j=0;j<f.length;j++)if(yy[j]){
    const {L,R,f:k}=f[j]
    all[L]++;all[R]++;por[k][L]++;por[k][R]++
   }
  }
  return casos.map((f,i)=>f.map(({L,R,par,f:k},j)=>{
   const g=fold[k],c=global.cnt,m=g.cnt,yp=por[k]
   const lado=x=>logit((all[x]-yp[x]+8*g.r)/(c[x]-m[x]+8))-g.prior
   const a=lado(L),b=lado(R)
   const out={s:Math.round((a+b)*1e10)/1e10,y:etiquetas[i][j]}
   if(extra){
    const l=c[L]-m[L],r=c[R]-m[R],p=c[par]-m[par],v=r/(global.s-g.s)
    Object.assign(out,{izq:red(a),der:red(b),raro:l&&r?red(-Math.log((p+8*v)/((l+8)*v))):0,
     previos:p,nL:l,nR:r,bL:all[L]-yp[L],bR:all[R]-yp[R]})
   }
   return out
  }))
 }
 return {estimar,marcas}
}
function auc(f,k='s'){
 const p=f.filter(t=>t.y),n=f.filter(t=>!t.y)
 if(!p.length||!n.length)return null
 let s=0
 for(const a of p)for(const b of n)s+=a[k]>b[k]?2:a[k]===b[k]?1:0
 return s/(2*p.length*n.length)
}
function macro(a,k='s'){return prom(a.map(f=>auc(f,k)).filter(v=>v!==null))}
function cupo(f,k='s'){
 const n=Math.ceil(f.length/10)
 if(!n)return []
 const corte=f.map(t=>t[k]).sort((a,b)=>b-a)[n-1]
 const cuota=(n-f.filter(t=>t[k]>corte).length)/f.filter(t=>t[k]===corte).length
 return f.map(t=>t[k]>corte?1:t[k]===corte?cuota:0)
}
function resumen(l,k='s'){
 const por=l.map((f,i)=>{
  const n=f.length,b=sum(f.map(t=>t.y)),sel=cupo(f,k),e=Math.ceil(n/10)
  return {id:'I'+[11,10,9,8,7,6,5,4,3,2,1,14,13,12][i],n,b,auc:red(auc(f,k)),cupo:e,
   halladas:red(sum(sel.map((v,j)=>v*f[j].y))),esperadas:n?red(e*b/n):0}
 })
 const tot=z=>red(sum(por.map(t=>t[z])))
 const h=tot('halladas'),b=tot('b'),c=tot('cupo')
 return {n:tot('n'),b,auc:red(macro(l,k)),lineas:por.filter(a=>a.auc!==null).length,
  cupo:c,halladas:h,esperadas:tot('esperadas'),precision:c?red(h/c):null,
  cobertura:b?red(h/b):null,por}
}
module.exports={sum,prom,red,lados,preparar,auc,macro,cupo,resumen}

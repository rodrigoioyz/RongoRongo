'use strict'
// Sensibilidad posterior a B649. Conserva las mismas selecciones.
const {todos,agrupar}=require('./literal.cjs')
const F=require('./frecuencia.json')
const map=new Map(todos.map(t=>[t.ref,t]))
const red=x=>+x.toFixed(7),sum=a=>a.reduce((s,v)=>s+v,0)
function contrastar(centros,k){
 const dado=t=>[k==='linea'?t.id:t.id.slice(0,2),t.base,+(t.tam===1)].join('/')
 const c=centros.map(t=>t.ref.map(r=>map.get(r)))
 const r=agrupar(todos,dado)
 const p=c.map(g=>{
  const f=g.map(t=>r.get(dado(t)))
  return sum([...new Set(f[0].map(t=>t.suf))].map(s=>f.reduce((v,h)=>v*h.filter(t=>t.suf===s).length/h.length,1)))
 })
 const grupos=[...agrupar(c.flat(),dado)].map(([id,v])=>({v,a:r.get(id).map(t=>t.suf)}))
 const obs=centros.filter(t=>t.igual).length
 let seed=650,ge=0
 const y=new Map()
 for(let i=0;i<9999;i++){
  for(const {v,a} of grupos)for(let j=0;j<v.length;j++){
   seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
   const h=j+Math.floor((seed>>>0)*(a.length-j)/4294967296)
   const t=a[h];a[h]=a[j];a[j]=t;y.set(v[j],t)
  }
  let n=0
  for(const g of c)if(g.every(t=>y.get(t)===y.get(g[0])))n++
  ge+=+(n>=obs)
 }
 return {n:c.length,iguales:obs,esperadas:red(sum(p)),variables:p.filter(t=>t>1e-10&&t<1-1e-10).length,ge,cola:(1+ge)/10000}
}
const res={}
for(const k of ['principal','sinSolapar']){
 const c=F.hpq[k].centros
 const por=Object.fromEntries([...agrupar(c,t=>t.ref.map(v=>v[0]).join(''))].map(([key,g])=>[key,{n:g.length,iguales:g.filter(t=>t.igual).length,esperadas:red(sum(g.map(t=>t.p)))}]))
 res[k]={por,cara:contrastar(c,'cara'),linea:contrastar(c,'linea')}
}
console.log(JSON.stringify(res,null,2))

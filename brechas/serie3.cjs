'use strict'
// B825. Permutación dentro de cada línea y cada base, sin mover figuras ni grupos.
const {tabla,frac,assert}=require('./base.cjs')
const {completos}=require('./cambios3.cjs')
// Cada subconjunto de k posiciones en una base con n apariciones pesa igual.
function contar(vars,y,pares){
 const d=Array(pares.length+1).fill(0n)
 function elegir(j,i,k){
  if(j===vars.length){
   d[pares.reduce((s,[a,b])=>s+y[a]*y[b],0)]++
   return
  }
  const {idx,n}=vars[j]
  if(i===n){elegir(j+1,0,vars[j+1]?.k);return}
  if(k<n-i){y[idx[i]]=0;elegir(j,i+1,k)}
  if(k>0){y[idx[i]]=1;elegir(j,i+1,k-1)}
 }
 elegir(0,0,vars[0].k)
 return d
}
function combinar(a,b){
 const d=Array(a.length+b.length-1).fill(0n)
 for(const [i,x] of a.entries())for(const [j,y] of b.entries())d[i+j]+=x*y
 return d
}
const totalD=d=>d.reduce((x,y)=>x+y,0n)
const detalle=[],res=[],aristas=[]
for(const variante of ['T','D1','D2','RRC','RRC3']){
 const c=variante==='RRC3'?'RRC':variante
 const lineas=new Map()
 for(const r of completos(c)){
  const id=r[0].id
  if(!lineas.has(id))lineas.set(id,{id,s:new Map(),p:[],g:[]})
  const {s,p,g}=lineas.get(id)
  let ant=null
  for(const t of r){
   if(!t.base||t.campos.slice(0,-1).some(z=>parseInt(z)===3)||variante==='RRC3'&&t.fin&&!t.s.endsWith('.3')){
    ant=null
    continue
   }
   if(!s.has(t.base))s.set(t.base,{n:0,k:0,idx:[]})
   const d=s.get(t.base),i=g.length
   d.n++;d.k+=+t.fin;d.idx.push(i)
   const u={i,b:t.base,d,ref:t.ref,x:t.raw,y:+t.fin}
   g.push(u)
   if(ant&&ant.b!==u.b)p.push([ant,u])
   ant=u
  }
 }

 const muestras=[]
 for(const {id,s,p,g} of lineas.values()){
  const vars=[...s.values()].filter(d=>d.k>0&&d.k<d.n)
  let fijo=0,obs=0,esp=0
  const pares=[]
  for(const [u,v] of p){
   const e=u.d.k/u.d.n*v.d.k/v.d.n
   if(e===1)fijo++
   if(e===0||e===1)continue
   obs+=u.y*v.y;esp+=e
   pares.push([u.i,v.i])
   aristas.push({variante,id,a:u.ref,grupoA:u.x,k1:u.d.k,n1:u.d.n,b:v.ref,grupoB:v.x,k2:v.d.k,n2:v.d.n,
    observado:u.y*v.y,esperado:frac(u.d.k*v.d.k,u.d.n*v.d.n)})
  }
  if(!pares.length)continue
  const v={variante,id,estratos:vars.length,pares:pares.length,fijo,obs,esp:frac(esp,1),dif:frac(obs-esp,1)}
  const distr=contar(vars,g.map(t=>t.y),pares)
  detalle.push({...v,formas:String(totalD(distr)),frecuencias:distr.join(',')})
  muestras.push({...v,esp,distr})
 }
 for(const filtro of ['todas','sinHPQ','sinACHPQ','sinGKE','sinACHPQGKE']){
  const a=muestras.filter(z=>filtro==='todas'||!filtro.slice(3).includes(z.id[0]))
  const total=k=>a.reduce((s,v)=>s+v[k],0)
  const obs=total('obs'),esp=total('esp'),b=a.map(v=>v.distr).reduce(combinar,[1n])
  const totalCasos=totalD(b),ge=totalD(b.slice(obs))
  const q=n=>b.findIndex((v,i)=>totalD(b.slice(0,i+1))*1000n>=BigInt(n)*totalCasos)
  assert(Math.abs((b.reduce((s,t,i)=>s+Number(t)*i,0)/Number(totalCasos))-esp)<1e-8)
  res.push({variante,filtro,lineas:a.length,mas:a.filter(v=>v.dif>0).length,menos:a.filter(v=>v.dif<0).length,
   pares:total('pares'),obs,esp:frac(esp,1),q025:q(25),q975:q(975),ge:String(ge),total:String(totalCasos),p:(Number(ge)/Number(totalCasos)).toPrecision(7)})
 }
}
tabla('serie3',res)
tabla('lineasSerie3',detalle)
tabla('paresSerie3',aristas)

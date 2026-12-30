'use strict'
const {T,loc,tabla,assert}=require('./base.cjs')
const grupos=[],aristas=[],lineas=new Map(),series=[]
const familias=[...new Set(T.tramos.map(r=>r.f))].sort()
for(const {a,id,f} of T.tramos){
 let serie=null
 for(let i=0;i<a.length;i++){
  const t=a[i]
  if(t.n!==2||t.k!==1||a[i+1]?.g!==t.g||a[i+1]?.k!==2){serie=null;continue}
  const j=grupos.length
  if(!lineas.has(id))lineas.set(id,[])
  lineas.get(id).push(j)
  if(!serie){serie=[];series.push(serie)}
  else{
   assert.equal(serie.at(-1),j-1)
   aristas.push({j:j-1,bit:1<<familias.indexOf(f)})
  }
  serie.push(j)
  grupos.push({v:t.x*1000+a[i+1].x,ref:loc(t)})
  i++
 }
}
const real=grupos.map(t=>t.v)
assert.equal(aristas.length,758)
assert.equal(familias.length,11)
function contar(g){
 const ix=new Map()
 let dos=0,tres=0
 for(const {j,bit} of aristas){
  const k=g[j]*1000000+g[j+1],prev=ix.get(k)||0
  if(prev&bit)continue
  ix.set(k,prev|bit)
  if(prev){
   const m=prev&(prev-1)
   if(!m)dos++
   else if(!(m&(m-1)))tres++
  }
 }
 return [dos,tres]
}
// Segundo recuento directo, sin codificar las familias como bits.
function comprobar(g,resultado){
 const d=new Map()
 for(const {j,bit} of aristas){
  const k=g[j]+'-'+g[j+1]
  if(!d.has(k))d.set(k,new Set())
  d.get(k).add(bit)
 }
 assert.deepEqual(resultado,[2,3].map(n=>[...d.values()].filter(t=>t.size>=n).length))
}
const observados=contar(real)
comprobar(real,observados)
assert.deepEqual(observados,[11,1])
function azar(seed){
 // Mulberry32
 return ()=>{
  let t=seed=seed+0x6D2B79F5|0
  t=Math.imul(t^t>>>15,t|1)
  t^=t+Math.imul(t^t>>>7,t|61)
  return ((t^t>>>14)>>>0)/4294967296
 }
}
const N=9999,filas=[],distribuciones=[],margenes=[]
for(const [modelo,pools,semilla] of [['linea',[...lineas.values()],72501],['serie',series,72502]]){
 const activos=pools.filter(p=>new Set(p.map(j=>real[j])).size>1)
 const porPos=new Map(pools.flatMap(p=>p.map(i=>[i,p])))
 assert.equal(porPos.size,grupos.length)
 for(const {j} of aristas){
  if(real[j]!==306003||real[j+1]!==28095)continue
  const p=porPos.get(j)
  assert(p===porPos.get(j+1))
  const n=p.length,iz=p.filter(i=>real[i]===real[j]).length,der=p.filter(i=>real[i]===real[j+1]).length
  margenes.push({modelo,inicio:grupos[j].ref,tamano:n,iz,der,probMismoOrden:(iz*der)+'/'+(n*(n-1))})
 }
 const rnd=azar(semilla),hist=[new Map(),new Map()]
 for(let rep=0;rep<N;rep++){
  const g=real.slice()
  for(const p of activos)for(let k=p.length-1;k>0;k--){
   const a=p[k],b=p[Math.floor(rnd()*(k+1))],v=g[a];g[a]=g[b];g[b]=v
  }
  const res=contar(g)
  if(rep%500===0||rep===N-1)comprobar(g,res)
  for(let h=0;h<2;h++)hist[h].set(res[h],(hist[h].get(res[h])||0)+1)
 }
 for(const h of [1,0]){
  const valores=[...hist[h]].sort((x,y)=>x[0]-y[0])
  assert.equal(valores.reduce((n,[,v])=>n+v,0),N)
  const ge=valores.filter(([k])=>k>=observados[h]).reduce((s,[,v])=>s+v,0)
  const media=valores.reduce((s,[k,v])=>s+k*v,0)/N
  filas.push({modelo,semilla,minFamilias:h+2,campos:grupos.length,posicionesVariables:activos.flat().length,
   observado:observados[h],media:media.toFixed(5),simulaciones:N,igualOSuperior:ge,fraccionAjustada:((ge+1)/(N+1)).toFixed(4)})
  for(const [claves,repeticiones] of valores)distribuciones.push({modelo,minFamilias:h+2,claves,repeticiones})
 }
}
assert.equal(margenes.length,8)
tabla('azarPares',filas)
tabla('distribucionPares',distribuciones)
tabla('movilidad',margenes)

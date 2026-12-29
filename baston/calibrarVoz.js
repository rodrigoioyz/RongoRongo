// B125. node baston/calibrarVoz.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
const b=require('./marcosVoz.js').preparar()
assert.deepEqual(b,require('./marcosVoz.json'))
const tabs='ABCE'
const media=v=>v.length?v.reduce((x,y)=>x+y,0)/v.length:null
const frac=x=>x===null?null:+x.toFixed(7)
function crear(est,modo){
 const codigos=[...new Set(est.listado.flatMap(t=>t.filas.map(x=>x.g)).filter(Boolean))].sort()
 const ids=new Map(codigos.map((g,k)=>[g,k]))
 const filas=est.listado.map(t=>({id:t.id,t:tabs.indexOf(t.T),v:t.filas.map(q=>q[modo]),j:t.filas.map(q=>q.g?ids.get(q.g):-1),p:[],n:[]}))
 assert.ok(filas.every(t=>t.t>=0))
 const m=codigos.length
 const vect=()=>new Float64Array(5*m)
 const N=vect(),L=vect(),E=vect(),M=vect(),ultima=vect(),peso=vect()
 function paso(rotar,detalle){
  N.fill(0);L.fill(0);E.fill(0);M.fill(0);ultima.fill(-1);peso.fill(NaN)
  for(const [i,t] of filas.entries()){
   const {v,j,p,n}=t,r=rotar(v.length),z=(t.t+1)*m
   p.length=n.length=0
   for(let k=0;k<v.length;k++){
    if(j[k]<0)continue
    const a=v[(k+r)%v.length]
    if(a>0)p.push(j[k])
    if(a<0)n.push(j[k])
   }
   const q=p.length/(p.length+n.length)
   for(const a of [p,n])for(const g of a){
    N[g]++;N[g+z]++
    if(ultima[g]!==i){L[g]++;L[g+z]++;ultima[g]=i}
    const d=(a===p?1:0)-q
    E[g]+=d;E[g+z]+=d
    if(a===p){M[g]++;M[g+z]++}
   }
  }
  for(let z=0;z<5*m;z+=m)for(let i=0;i<m;i++){
   const n=N[i]-(z?N[z+i]:0),l=L[i]-(z?L[z+i]:0)
   if(n>=3&&l>=2)peso[z+i]=(E[i]-(z?E[z+i]:0))/n
  }
  const votos=[[],[],[],[]],fichas=[]
  for(const t of filas){
   const z=(t.t+1)*m
   let pares=0,puntos=0
   for(const u of t.p)if(Number.isFinite(peso[z+u]))for(const v of t.n){
    const d=peso[z+u]-peso[z+v]
    if(!Number.isFinite(d))continue
    pares++;puntos+=Math.abs(d)<1e-10?0.5:d>0?1:0
   }
   if(pares)votos[t.t].push(puntos/pares)
   if(detalle)fichas.push({id:t.id,pares,puntos})
  }
  const parciales=votos.map(media)
  const total=parciales.includes(null)?null:media(parciales)
  if(!detalle)return total
  const exterior={}
  for(const [i,g] of codigos.entries())if(N[i])exterior[g]={P:M[i],N:N[i]-M[i],lineas:L[i],peso:Number.isFinite(peso[i])?frac(peso[i]):null}
  const piezas=[...tabs].map((t,i)=>({t,lineas:votos[i].length,pares:fichas.filter(q=>q.id[0]===t).reduce((s,y)=>s+y.pares,0),auc:frac(parciales[i])}))
  return {total:frac(total),piezas,fichas,exterior}
 }
 return paso
}
function medir(est,modo){
 const paso=crear(est,modo)
 let semilla=123076
 const rotar=n=>{
  semilla=(Math.imul(1664525,semilla)+1013904223)>>>0
  return Math.floor(n*semilla/4294967296)
 }
 const obs=paso(()=>0,true),ref=paso(()=>0,false)
 const rev=Array.from({length:1999},()=>paso(rotar,false))
 const nulos=rev.filter(x=>x!==null).sort((a,b)=>a-b)
 const p95=nulos[Math.ceil(nulos.length*.95)-1]??null
 const supera=nulos.filter(x=>x>=ref-1e-10).length
 const eta=ref===null?null:(1+supera)/(1+nulos.length)
 return {...obs,nulos:nulos.length,sinCobertura:rev.length-nulos.length,mediaNula:frac(media(nulos)),p95:frac(p95),supera,p:frac(eta),pasa:obs.piezas.every(x=>x.auc>0.5)&&p95!==null&&ref>p95}
}
const ed=q=>({principal:medir(q,'p'),ampliado:medir(q,'a')})
const salida={hashM:b.hashM,D1:ed(b.D1),D2:ed(b.D2)}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require('./calibrarVoz.json'));console.log('OK calibrarVoz')
}else console.log(JSON.stringify(salida))

'use strict'
const {lista}=require('./copias.cjs')
const {todos,agrupar,unicos}=require('./literal.cjs')
const grupos=require('./bloques.json')
const assert=require('node:assert/strict')
const porRef=new Map(todos.map(t=>[t.ref,t]))
let seed=649
function azar(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
const suma=a=>a.reduce((v,w)=>v+w,0),red=x=>+x.toFixed(8)
function seleccionar(k,solo){
 const a=lista.filter(t=>t.estricto!=='fuera'&&(k==='tres'?t.estrictoPiezas==='HPQ':t.familia===k.toUpperCase()))
 const v=a.map(t=>({clave:t.clave,g:[...t.estrictoPiezas].map(o=>porRef.get(t[o]))})).filter(t=>new Set(t.g.map(v=>v.base)).size===1)
 if(!solo)return v
 const mapa=new Map(v.map(t=>[t.clave,t]))
 return grupos[k].bloques.map(b=>b.map(t=>t[0]).sort().map(c=>mapa.get(c)).find(Boolean)).filter(Boolean)
}
function calcular(k,solo=false,partir=true){
 const lugares=seleccionar(k,solo)
 const usados=lugares.flatMap(t=>t.g)
 assert.equal(new Set(usados).size,usados.length)
 const id=t=>[t.o,t.base,partir?+(t.tam===1):0].join('/')
 const pool=agrupar(todos,id)
 const estratos=[...agrupar(usados,id)].map(([nombre,a])=>{
  const v=pool.get(nombre).map(t=>t.suf)
  return {v,a}
 })
 const obs=t=>t.g.every(v=>v.suf===t.g[0].suf)
 const centros=lugares.map(t=>{
  const p=t.g.map(v=>pool.get(id(v)))
  const f=unicos(p[0].map(v=>v.suf))
  const prob=s=>p.reduce((r,g)=>r*g.filter(v=>v.suf===s).length/g.length,1)
  const pr=suma(f.map(prob)),pc=suma(f.filter(Boolean).map(prob))
  return {clave:t.clave,ref:t.g.map(v=>v.ref),forma:t.g.map(v=>v.forma),igual:obs(t),p:red(pr),pLetra:red(pc)}
 })
 const n=lugares.filter(obs).length,c=lugares.filter(t=>obs(t)&&t.g[0].suf).length
 const esperado=campo=>red(suma(centros.map(t=>t[campo])))
 let ge=0,letra=0,media=0
 // Muestreo parcial Fisher-Yates. Cada permutación arranca de la anterior.
 const y=new Map()
 for(let i=0;i<9999;i++){
  for(const {v,a} of estratos)for(let j=0;j<a.length;j++){
   const u=j+Math.floor(azar()*(v.length-j))
   const temp=v[u];v[u]=v[j];v[j]=temp
   y.set(a[j],temp)
  }
  let h=0,l=0
  for(const t of lugares){
   const s=y.get(t.g[0])
   if(t.g.every(v=>y.get(v)===s)){h++;if(s)l++}
  }
  ge+=+(h>=n);letra+=+(l>=c);media+=h
 }
 assert(Math.abs(esperado('p')-media/9999)<0.35)
 const variables=campo=>centros.filter(t=>t[campo]>0&&t[campo]<1).length
 return {n:centros.length,variables:variables('p'),iguales:n,esperado:esperado('p'),mediaSimulada:red(media/9999),
  ge,cola:(1+ge)/10000,conLetra:{variables:variables('pLetra'),iguales:c,esperado:esperado('pLetra'),ge:letra,cola:(1+letra)/10000},centros}
}
const res={}
for(const k of ['hpq','tres','gk']){
 res[k]={principal:calcular(k),sinPartir:calcular(k,false,false),sinSolapar:calcular(k,true)}
}
console.log(JSON.stringify(res))

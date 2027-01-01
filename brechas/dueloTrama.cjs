'use strict'
// B935. Las mismas preguntas para todas las reglas, seleccionadas de forma simétrica.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{palabras}=require('./marcasPunta.cjs')
const {ed}=require('./tercera003.cjs'),{barra}=require('./matrizTrama.cjs')
const keys=['M','L','union','solo050']
function predecir(G,L){
 const D=L.map(t=>G.length?Math.min(...G.map(u=>Math.abs(t.W-u.W))):999)
 const d=Math.min(...D),c=L.filter((_,j)=>D[j]===d)
 const y=c.filter(t=>t.H).length
 return {d,puestos:c.map(t=>t.W).join('/'),valor:y/c.length,min:+(y===c.length),max:+(y>0)}
}
function signo(v,w){
 const n=v+w
 let p=1/2**n,s=0
 for(let j=0;j<=Math.min(v,w);j++){s+=p;p*=((n-j)/(j+1))}
 return +Math.min(1,2*s).toPrecision(6)
}
const detalle=[],result=[]
for(const c of ed){
 const pool=[]
 for(const {id,g,y} of datos(c)){
  const M=g.filter(t=>barra(t,c)&&barra(t,c)!=='L'),L=g.filter(t=>barra(t,c)==='L')
  if(!M.length||!L.length)continue
  const gs={M,L,union:M.concat(L),solo050:g.filter(t=>t.xs.includes(50))},F={}
  y.forEach((w,j)=>{
   const v=palabras(w)
   if(v.at(-2)!=='te'||v.length!==w.length)return
   const pref=v.slice(0,-1).join(' ')
   ;(F[pref]??=[]).push({W:j+1,H:+['henua','fenua'].includes(v.at(-1))})
  })
  for(const [pref,A] of Object.entries(F)){
   if(A.length<2)continue
   const b=Object.fromEntries(keys.map(k=>[k,predecir(gs[k],A)])),n=A.length,h=A.filter(t=>t.H).length
   pool.push({id,pref,n,h,...b})
  }
 }
 for(const zona of ['dosCerca','unaCerca','sinLimite'])for(const solo of [1,0]){
  const eleg=[]
  for(const t of pool){
   t.dist=zona==='dosCerca'?Math.max(t.M.d,t.L.d):t.union.d
   if(zona!=='sinLimite'&&t.dist>2)continue
   eleg.push({...t})
  }
  eleg.sort((x,y)=>x.dist-y.dist||y.n-x.n||(x.pref<y.pref?-1:x.pref>y.pref?1:0))
  const a=eleg.filter((t,i)=>!solo||eleg.findIndex(u=>u.id===t.id)===i)
  assert(a.length)
  const suma=fn=>+a.reduce((s,t)=>s+fn(t),0).toFixed(5)
  for(const k of keys){
   const v=suma(t=>+(t[k].valor>t.L.valor)),w=suma(t=>+(t[k].valor<t.L.valor))
   result.push({c,zona,solo,k,n:a.length,lineas:new Set(a.map(t=>t.id)).size,esp:suma(t=>t.h/t.n),min:suma(t=>t[k].min),max:suma(t=>t[k].max),promedio:suma(t=>t[k].valor),mejorL:v,peorL:w,signo:solo?signo(v,w):'-'})
   for(const t of a)detalle.push({c,zona,solo,k,id:t.id,pref:t.pref,n:t.n,h:t.h,...t[k]})
  }
 }
}
tabla('dueloTrama',result)
tabla('preguntasTrama',detalle)

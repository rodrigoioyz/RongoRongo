'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1071–72. Reserva de familias. Ver plan90.md. Sin dependencias estadísticas.
const metodos=['iz','de','par'],R=999, x=f=>f==='1'||f==='5', oculta=f=>x(f)?'X':f
const resultados=[],ejemplos=[],porFamilia=[]
const red=x=>+x.toFixed(6)
function posiciones(c){
 const a=[]
 for(const L of datos[c]){
  const s=continuo(L)
  for(let i=1;i<s.length-1;i++){
   const t=s[i]
   if(!x(t.f))continue
   const iz=oculta(s[i-1].f),de=oculta(s[i+1].f)
   a.push({sitio:pos(t),obj:t.id[0],fam:familia(t.id),lugar:clase(t),iz,de,par:iz+' '+de,cinco:+(t.f==='5')})
  }
 }
 return a
}
function azar(seed){
 let a=seed
 return n=>{
  a=(a+0x6D2B79F5)>>>0
  let t=Math.imul(a^(a>>>15),1|a)
  t^=t+Math.imul(t^(t>>>7),61|t)
  return Math.floor(n*((t^(t>>>14))>>>0)/4294967296)
 }
}
function evaluar(c,serie,a,seed){
 const aleatorio=azar(seed),N=a.length,idx=a.map((_,i)=>i),y=a.map(t=>t.cinco),n5=y.reduce((r,z)=>r+z,0),n1=N-n5
 const estratos=[...agrupar(idx,i=>a[i].obj+'/'+a[i].lugar).values()]
 const familias=agrupar(idx,i=>a[i].fam)
 const modelos=metodos.map(m=>{
  const grupos=agrupar(idx,i=>a[i][m])
  const reglas=[]
  for(const [f,I] of familias){
   const t5=n5-I.reduce((r,i)=>r+y[i],0),t1=n1-(I.length-n5+t5)
   assert(t5>0&&t1>0)
   for(const [v,test] of agrupar(I,i=>a[i][m])){
    const train=grupos.get(v).filter(i=>a[i].fam!==f)
    if(new Set(train.map(i=>a[i].fam)).size<2)continue
    reglas.push({test,train,t5,t1})
   }
  }
  return z=>{
   const pred=new Int8Array(N).fill(-1)
   for(const {test,train,t5,t1} of reglas){
    let v=0
    for(const i of train)v+=z[i]
    const delta=v*t1-(train.length-v)*t5
    if(delta)for(const i of test)pred[i]=+(delta>0)
   }
   return pred
  }
 })
 function balance(z,p){
  let d1=0,d5=0
  for(let i=0;i<N;i++)if(p[i]!==-1){
   if(z[i])d5+=p[i]?1:-1
   else d1+=p[i]?-1:1
  }
  return .5+.25*(d1/n1+d5/n5)
 }
 function detalle(I,p){
  const s={n1:0,dec1:0,bien1:0,n5:0,dec5:0,bien5:0}
  for(const i of I){
   const q=y[i]?'5':'1'
   s['n'+q]++
   if(p[i]===-1)continue
   s['dec'+q]++;s['bien'+q]+=+(y[i]===p[i])
  }
  const b=k=>.5+(s['bien'+k]-.5*s['dec'+k])/s['n'+k]
  return {...s,cobertura:red((s.dec1+s.dec5)/I.length),BA:s.n1&&s.n5?red((b(1)+b(5))/2):'-'}
 }
 const real=modelos.map(fn=>fn(y)),obs=real.map(p=>balance(y,p))
 const sim=[],max=[]
 for(let k=0;k<R;k++){
  const z=y.slice()
  for(const I of estratos)for(let j=I.length-1;j>0;j--){
   const i=I[j],h=I[aleatorio(j+1)],w=z[i]
   z[i]=z[h];z[h]=w
  }
  const s=modelos.map(fn=>balance(z,fn(z)))
  sim.push(s);max.push(Math.max(...s))
 }
 max.sort((a,b)=>a-b)
 const pval=(s,r)=>(1+s.filter(v=>v>=r-1e-12).length)/(1+R)
 for(const [j,m] of metodos.entries()){
  const p=real[j],h=detalle(idx,p)
  assert.equal(red(obs[j]),h.BA)
  const nul=sim.map(z=>z[j])
  resultados.push({c,serie,m,...h,mediaNula:red(nul.reduce((r,v)=>r+v,0)/R),p:pval(nul,obs[j]),pMax:pval(max,obs[j]),q95Max:red(max[Math.ceil(.95*R)-1]),seed})
  for(const [fam,I] of familias)porFamilia.push({c,serie,m,fam,...detalle(I,p)})
 }
 if(c==='RRC')for(const [i,t] of a.entries()){
  const {sitio,fam,lugar,iz,de,cinco}=t
  const [pIz,pDe,pPar]=real.map(z=>['-','1','5'][z[i]+1])
  ejemplos.push({serie,sitio,fam,lugar,iz,de,centro:cinco?5:1,pIz,pDe,pPar})
 }
}
for(const [j,c] of ed.entries()){
 const a=posiciones(c)
 evaluar(c,'todo',a,90101+10*j)
 evaluar(c,'sinHPQ',a.filter(t=>t.fam!=='HPQ'),90102+10*j)
}
tabla('transferencia90',resultados)
tabla('familias90',porFamilia)
tabla('predicciones90',ejemplos)

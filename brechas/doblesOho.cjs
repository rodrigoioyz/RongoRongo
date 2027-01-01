'use strict'
// B946. Generalización a otras bases. La condición principal es dos manos frente a una con el mismo soporte.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs')
const {ed}=require('./tercera003.cjs'),{glosa}=require('./tupu.cjs')
const A=[],Z=[],R=[]
const bin=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)}
for(const c of ed){
 const D=datos(c),G=[]
 for(const {id,g,y}of D){
  const W=y.flatMap((w,j)=>w.includes(27)?[j+1]:[])
  for(const t of g){
   const a=t.xs.filter(Boolean),h=a.filter(t=>t===6).length,b=a.filter(t=>t!==6)
   const foco=b.length===1&&a.length===3&&a[0]===6&&a[2]===6
   const cerca=W.length?Math.min(...W.map(v=>Math.abs(v-t.W))):999
   const z={c,id,ref:t.ref,raw:t.raw,base:b.join('.')||'-',manos:h,envuelve:+foco,centro:t.W,dist:cerca,
    voz:glosa(y[t.W-1]),oho:W.filter(v=>Math.abs(v-t.W)<=3).join('|')||'-'}
   if(h>1)A.push(z)
   if(foco||b.length===1&&h<2)G.push(z)
  }
 }
 const bases=new Set(G.filter(t=>t.envuelve).map(t=>t.base))
 const B=G.filter(t=>bases.has(t.base))
 Z.push(...B.filter(t=>t.manos))
 for(const ambito of ['otras','sinAa7Bv8','barra','todas'])for(const contra of [1,0])for(const estrato of ['base','pieza','linea'])for(const r of [0,1,2,3]){
  const grupos={}
  for(const t of B){
   if(t.manos!==2&&t.manos!==contra)continue
   if(ambito==='otras'&&t.base==='1'||ambito==='sinAa7Bv8'&&['Aa7','Bv8'].includes(t.id)||ambito==='barra'&&t.base!=='1')continue
   const k=t.base+'-'+(estrato==='base'?'':estrato==='pieza'?t.id[0]:t.id)
   ;(grupos[k]??=[]).push(t)
  }
  let n=0,x=0,m=0,z=0,dist=[1],d=0,libres=0
  const ids=[]
  for(const [k,l] of Object.entries(grupos)){
   const a=l.filter(t=>t.manos===2),b=l.filter(t=>t.manos===contra)
   libres+=a.length
   if(!a.length||!b.length)continue
   ids.push(k)
   const p=a.filter(t=>t.dist<=r).length,q=b.filter(t=>t.dist<=r).length
   n+=a.length;m+=b.length;x+=p;z+=q;d+=a.length*(p+q)/l.length
   const tmp=Array(dist.length+a.length).fill(0)
   for(let j=0;j<=a.length;j++){
    const v=bin(p+q,j)*bin(l.length-p-q,a.length-j)/bin(l.length,a.length)
    dist.forEach((s,u)=>tmp[u+j]+=s*v)
   }
   dist=tmp
  }
  assert(Math.abs(dist.reduce((p,q)=>p+q,0)-1)<1e-7)
  R.push({c,ambito,contra,estrato,r,disponibles:libres,comparables:n,x,m,z,esperado:+d.toFixed(5),cola:n?+dist.slice(x).reduce((p,q)=>p+q,0).toPrecision(6):'-',ids:ids.join('|')||'-'})
 }
}
tabla('doblesOho',A)
tabla('soportesOho',Z)
tabla('transferirOho',R)

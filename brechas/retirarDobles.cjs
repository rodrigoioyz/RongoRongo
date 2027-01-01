'use strict'
// B948. El nombre y la presencia de oho quedan fuera del coste de emparejamiento.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs'),{optimos}=require('./juntasTrama.cjs')
const A=[],R=[],P=[]
function suma(a,fn){return a.filter(fn).length}
function comb(n,k){
 if(k<0||k>n)return 0
 let p=1
 for(let i=1;i<=k;i++)p=p*(n-i+1)/i
 return Math.round(p)
}
// Conservar el número de V por línea y por miembro, observar cuántos aciertos tienen V.
function test(A){
 const estratos={}
 for(const t of A)(estratos[t.id+t.X]??=[]).push(t)
 let n=0,obs=0,esp=0,d=[1],informan=[]
 for(const [k,a]of Object.entries(estratos)){
  const l=a.length,h=suma(a,t=>t.ac),v=suma(a,t=>t.oho)
  if(!h||h===l||!v||v===l)continue
  informan.push(k);n+=l;obs+=suma(a,t=>t.ac&&t.oho);esp+=v*h/l
  const u=Array(d.length+v).fill(0)
  for(let j=0;j<=v;j++){
   const p=comb(h,j)*comb(l-h,v-j)/comb(l,v)
   d.forEach((q,i)=>u[i+j]+=q*p)
  }
  d=u
 }
 assert(Math.abs(d.reduce((s,p)=>s+p,0)-1)<1e-8)
 return {estratos:informan.length,informan:informan.join('|')||'-',n,obs,esp:+esp.toFixed(4),cola:informan.length?+d.slice(obs).reduce((s,p)=>s+p,0).toPrecision(7):'-'}
}
for(const c of ed){
 const D=datos(c)
 for(const filtro of ['todos','sinDobles','sinPasajes'])for(const r of [0,1,2,3]){
  const B=[]
  for(const {id,g,y}of D){
   if(filtro==='sinPasajes'&&['Aa7','Bv8'].includes(id))continue
   const G=g.filter(t=>(t.xs.includes(6)!==t.xs.includes(60))&&(filtro==='todos'||suma(t.xs,v=>v===6)<2))
   const W=y.flatMap((w,j)=>/\b(vae|rima)\b/.test(glosa(w))?[{w,a:j+1,b:j+1}]:[])
   const {L}=optimos(G,W,r)
   for(const w of W){
    const g6=L.map(l=>l.find(([t,v])=>w===v)?.[0])
    const yhat=new Set(g6.map(t=>!t?'-':t.xs.includes(6)?'rima':'vae'))
    const pred=yhat.size===1?[...yhat][0]:'?',X=glosa(w.w).split(' ').includes('rima')?'rima':'vae'
    const row={c,filtro,id,W:w.a,X,oho:+w.w.includes(27),pred,ac:+(pred===X),texto:glosa(w.w),refs:[...new Set(g6.map(t=>t?.ref||'-'))].join('|')}
    B.push(row)
    if(r===2&&filtro==='sinDobles')A.push(row)
   }
  }
  for(const x of ['ambos','rima','vae']){
   const q=B.filter(t=>x==='ambos'||t.X===x)
   P.push({c,filtro,r,x,...test(q)})
   for(const oho of [0,1]){
    const a=q.filter(t=>t.oho===oho)
    R.push({c,filtro,r,x,oho,n:a.length,lineas:new Set(a.map(t=>t.id)).size,ac:suma(a,t=>t.ac),err:suma(a,t=>!t.ac&&!['?','-'].includes(t.pred)),ambiguo:suma(a,t=>t.pred==='?'),sin:suma(a,t=>t.pred==='-')})
   }
  }
 }
}
tabla('retirarDobles',A)
tabla('totalDobles',R)
tabla('verboCondicional',P)

'use strict'
// B950. Selección solo por rasgos gráficos, fondo circular común a todas las hipótesis.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {ed,ok}=require('./tercera003.cjs'),{glosa}=require('./tupu.cjs')
const B=9999,red=x=>+x.toFixed(6)
const rank=[],test=[],detalle=[]
for(const c of ed){
 const D=datos(c).map(({id,g,y})=>{
  const u=y.flatMap((w,i)=>/\b(rima|vae)\b/.test(glosa(w))?[]:[{W:i+1,label:+w.includes(27),texto:glosa(w)}])
  return {id,g,u,j:u.flatMap((w,i)=>w.label?[i]:[])}
 })
 // Rotar la misma voz de la misma manera para cada signo y edición.
 let seed=941950
 const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 for(const t of D)t.sh=Uint16Array.from({length:B},()=>Math.floor(rnd()*t.u.length))
 const keys=[...new Set(D.flatMap(t=>t.g.flatMap(u=>u.xs.filter(ok))))].sort((x,y)=>x-y)
 for(const r of [2,0,1]){
  const C=[]
  for(const x of keys){
   const P=[]
   for(const t of D){
    const L=t.g.filter(s=>s.xs.includes(x))
    if(!L.length)continue
    const v=t.u.map(w=>+L.some(g=>Math.abs(g.W-w.W)<=r))
    const hits=v.map((_,s)=>t.j.reduce((u,i)=>u+v[(i+s)%v.length],0))
    const e=hits.reduce((a,b)=>a+b,0)/hits.length
    const va=hits.reduce((a,b)=>a+(b-e)**2,0)/hits.length
    P.push({id:t.id,p:t.id[0],n:L.length,t,hits,e,va,ref:L})
   }
   const sum=(L,f)=>L.reduce((a,t)=>a+f(t),0)
   function stat(L){
    const m=sum(L,t=>t.n),p=new Set(L.map(t=>t.p)).size,obs=sum(L,t=>t.hits[0]),esp=sum(L,t=>t.e),sd=Math.sqrt(sum(L,t=>t.va))
    return {m,p,obs,esp,sd,z:sd?(obs-esp)/sd:0}
   }
   const s=stat(P)
   C.push({x,P,s,stat})
  }
  const candidatos=C.filter(t=>t.s.m>=8&&t.s.p>=3&&t.s.sd>0).sort((u,v)=>v.s.z-u.s.z||u.x-v.x)
  const max=Float64Array.from({length:B},()=>-Infinity)
  for(const {P,s}of candidatos){
   const count=new Uint16Array(B)
   for(const {hits,t}of P)for(let i=0;i<B;i++)count[i]+=hits[t.sh[i]]
   for(let i=0;i<B;i++)max[i]=Math.max(max[i],(count[i]-s.esp)/s.sd)
  }
  for(const [i,{x,P,s}] of candidatos.entries()){
   const cola=(1+max.reduce((q,v)=>q+(v>=s.z-1e-10),0))/(1+B)
   rank.push({c,r,puesto:i+1,x,candidatos:candidatos.length,n:s.m,piezas:s.p,obs:s.obs,esp:red(s.esp),sd:red(s.sd),z:red(s.z),pMax:cola})
   if(!i&&r===2)for(const {t,ref}of P)for(const j of t.j){
    const g=ref.filter(u=>Math.abs(u.W-t.u[j].W)<=r)
    if(g.length)detalle.push({c,x,id:t.id,...t.u[j],ref:g.map(u=>u.ref).join('|')})
   }
  }
  for(const reserva of ['A','B','C','E']){
   const E=C.map(t=>({...t,train:t.stat(t.P.filter(v=>v.p!==reserva)),out:t.stat(t.P.filter(v=>v.p===reserva))})).filter(t=>t.train.m>=8&&t.train.p===3&&t.train.sd>0).sort((u,v)=>v.train.z-u.train.z||u.x-v.x)
   const {x,train,out}=E[0]
   test.push({c,r,reserva,x,entrenados:E.length,zEntrena:red(train.z),nFuera:out.m,obs:out.obs,esp:red(out.esp),sd:red(out.sd),zFuera:out.sd?red(out.z):'-'})
  }
 }
}
tabla('barridoOho',rank)
tabla('reservaOho',test)
tabla('punterosOho',detalle)

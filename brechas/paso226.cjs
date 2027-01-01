'use strict'
// B964. Comparar posturas dentro de una cabeza con una sola asignación por W y por G.
const {A}=require('./cabezas226.cjs'),{D,voz}=require('./marcos226.cjs')
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{ed}=require('./tercera003.cjs'),{optimos}=require('./juntasTrama.cjs')
const T=[],M=[],N=[],otros=new Set()
for(const c of ed)for(const {id,g,y}of datos(c)){
 const G=[]
 for(const t of g){
  const a=A.find(q=>q.ref===t.ref)
  if(c==='RRC'){if(a)G.push({...t,h:a.cabeza,p:a.pierna});continue}
  const v=t.xs.filter(z=>[206,226,306,326].includes(z))
  if(v.length===1)G.push({...t,h:v[0]>=300?'P':'F',p:v[0]%100===26?'E':'B'})
 }
 if(!G.length)continue
 for(const incluirRere of [0,1]){
  const W=y.flatMap((w,i)=>{
   const texto=voz(w),u=texto.split(' ').filter(x=>['oho','moe','noho','rere'].includes(x))
   if(u.length!==1||(!incluirRere&&u[0]==='rere'))return []
   return [{a:i+1,b:i+1,texto,v:u[0],cl:['oho','rere'].includes(u[0])?'M':'R'}]
  })
  for(const r of [2,1,0]){
   const {L}=optimos(G,W,r)
   for(const t of G){
    const q=L.map(l=>l.find(([u])=>u===t)?.[1]),cl=new Set(q.map(w=>w?.cl||'-'))
    T.push({c,id,ref:t.ref,raw:t.raw,centro:t.W,h:t.h,p:t.p,incluirRere,r,asignacion:cl.size===1?[...cl][0]:'?',W:[...new Set(q.map(w=>w?w.a+'='+w.texto:'-'))].join('|')})
   }
  }
 }
}
const choose=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return Math.round(v)}
for(const c of ed)for(const incluir of [0,1])for(const r of [2,1,0])for(const h of ['P','F'])for(const zona of ['todo','sinB','sinPares','soloTagata','sinA','sinC','sinE']){
 const base=T.filter(t=>t.c===c&&t.incluirRere===incluir&&t.r===r&&t.h===h&&'EB'.includes(t.p)&&(zona==='todo'||(zona==='sinPares'?!['Bv6','Bv7','Bv11'].includes(t.id):zona==='soloTagata'?/\btagata\b/.test(t.W):t.id[0]!==zona.slice(3))))
 const L=base.filter(t=>'MR'.includes(t.asignacion)),row={c,incluir,r,h,zona,n:base.length,asignados:L.length}
 for(const p of ['E','B'])for(const k of ['M','R'])row[p+k]=L.filter(t=>t.p===p&&t.asignacion===k).length
 let hist=[1],esperado=0,inform=0,obs=0
 for(const o of 'ABCE'){
  const a=L.filter(t=>t.id[0]===o),n=a.length,m=a.filter(t=>t.p==='E').length,v=a.filter(t=>t.asignacion==='M').length
  if(!n||!m||m===n||!v||v===n)continue
  inform++;esperado+=m*v/n;obs+=a.filter(t=>t.p==='E'&&t.asignacion==='M').length
  let w=Array(hist.length+m).fill(0)
  for(let j=0;j<=m;j++){
   const p=choose(v,j)*choose(n-v,m-j)/choose(n,m)
   hist.forEach((q,i)=>w[i+j]+=q*p)
  }
  hist=w
 }
 assert(Math.abs(hist.reduce((a,b)=>a+b,0)-1)<1e-6)
 M.push({...row,inform,obsInform:obs,esperadoInform:+esperado.toFixed(4),cola:inform?+hist.slice(obs).reduce((s,t)=>s+t,0).toFixed(5):'-'})
}
tabla('eleccionesPaso',T);tabla('paso226',M)

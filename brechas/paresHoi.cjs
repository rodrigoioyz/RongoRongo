'use strict'
// B996. ¿Cuántas parejas orales recurrentes se acercan tanto al puño en líneas distintas?
const {L,voz}=require('./rastroHoi.cjs'),{tabla}=require('./base.cjs')
const Q=[],Top=[]
for(const c of ['RRC','T'])for(const zona of ['todo','sinCa2','sinC'])for(const norm of [0,1]){
 const H=new Map()
 for(const {id,y,g} of L[c]){
  if(zona==='sinCa2'&&id==='Ca2'||zona==='sinC'&&id[0]==='C')continue
  for(const [i,w] of y.entries()){
   const p=voz(w).split(' ').map(s=>norm?s.replace(/([aeiou])\1+/g,'$1'):s)
   const dis=[62,6,74].map(x=>Math.min(Infinity,...g.filter(t=>t.xs.includes(x)).map(t=>Math.abs(t.W-i-1))))
   for(let j=1;j<p.length;j++){
    const k=p[j-1]+' '+p[j]
    if(!H.has(k))H.set(k,new Map())
    const b=H.get(k)
    if(!b.has(id))b.set(id,dis)
    else b.set(id,b.get(id).map((v,q)=>Math.min(v,dis[q])))
   }
  }
 }
 for(const [ix,signo] of [62,6,74].entries())for(const r of [1,2,3]){
  const a=[...H].map(([par,s])=>{
   const l=[...s].filter(([id,d])=>d[ix]<=r)
   return {par,lin:s.size,h:l.length,ids:l.map(z=>z[0]).join(' ')||'-'}
  })
  for(const foco of norm?['hoi hatu']:['hoi hatu','hoi haatu']){
   const f=a.find(z=>z.par===foco)
   if(!f)continue
   const b=a.filter(z=>z.lin>=f.lin),u=b.filter(z=>z.lin===f.lin)
   const mejor=z=>z.h*f.lin>f.h*z.lin,igual=z=>z.h*f.lin===f.h*z.lin
   Q.push({c,zona,norm,signo,r,...f,pares:a.length,comparables:b.length,superan:b.filter(mejor).length,empatan:b.filter(igual).length,mismoN:u.length,superanN:u.filter(mejor).length,empatanN:u.filter(igual).length})
   if(norm&&signo===62){
    b.sort((a,b)=>b.h*a.lin-a.h*b.lin||b.lin-a.lin||(a.par<b.par?-1:1))
    for(const [i,t] of b.entries())if(i<10||t.par===foco)Top.push({c,zona,norm,signo,r,orden:i+1,...t})
   }
  }
 }
}
tabla('paresHoi',Q)
tabla('otrosParesHoi',Top)

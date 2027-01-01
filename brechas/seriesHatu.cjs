'use strict'
// B991. Series delimitadas por 381.001 y kiore + henua, sin puntuar hoi.
const {L,voz,hh}=require('./rastroHoi.cjs'),{tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const A=[],B=[],C=[]
const join=(a,b)=>a.map(b).join(' / ')
for(const c of ed){
 const k=c==='RRC'?381:380
 for(const {id,g,y} of L[c]){
  const marcas=g.flatMap((t,i)=>t.xs.join('.')===k+'.1'?[i]:[])
  const hit=y.flatMap((w,i)=>{if(!/\bkiore\b/.test(voz(w)))return []
   const fin=/\bhenua\b/.test(voz(w))?i:i+1<y.length&&/^(?:te )?henua$/.test(voz(y[i+1]))?i+1:-1
   return fin<0?[]:[{i,fin}]})
  if(marcas.length>=2||hit.length>=2)A.push({c,id,nG:marcas.length,nW:hit.length,G:marcas.map(i=>g[i].g).join(' ')||'-',W:hit.map(t=>t.i+1).join(' ')||'-'})
  if(id==='Ca3'){
   assert(marcas.length===6&&hit.length===6)
   for(let j=0;j<5;j++){
    const s=g.slice(marcas[j]+1,marcas[j+1]),w=y.slice(hit[j].fin+1,hit[j+1].i)
    B.push({c,serie:j+1,G:s.map(t=>t.g).join(' '),grupos:join(s,t=>t.raw),W:hit[j].fin+2+'-'+hit[j+1].i,voz:join(w,voz),
     n256:s.filter(t=>t.xs.includes(256)).length,n062:s.flatMap(t=>t.xs).filter(z=>z===62).length,n063:s.flatMap(t=>t.xs).filter(z=>z===63).length,
     hatu:+w.some(hh),toki:+w.some(a=>/\btoki\b/.test(voz(a))),iri:+w.some(a=>/\biri\b/.test(voz(a)))})
   }
  }
  // En Ca2 se consume el doblete como un solo bloque solo si hay dos grupos idénticos.
  if(id==='Ca2'||id==='Ca12'){
   const x=id==='Ca2'?70:47,et=x===70?'vai':'mauga'
   const p=g.flatMap((t,i)=>t.xs.length===1&&t.x===x?[i]:[]),q=y.flatMap((w,i)=>voz(w).split(' ').includes(et)?[i]:[])
   assert(p.length===2&&q.length>=2)
   const r=g.slice(p[0]+1,p[1]),z=y.slice(q.at(-2)+1,q.at(-1)),u=[]
   for(let i=0;i<r.length;i++){
    const t=r[i],b=[t]
    if(t.x===(c==='RRC'?90:91)&&t.raw===r[i+1]?.raw)b.push(r[++i])
    u.push(b)
   }
   assert(u.length===z.length)
   for(let j=0;j<u.length;j++)C.push({c,id,extremosG:p.map(i=>g[i].g).join(' '),extremosW:q.slice(-2).map(i=>i+1).join(' '),G:u[j].map(t=>t.g).join(' '),raw:join(u[j],t=>t.raw),W:q.at(-2)+j+2,voz:voz(z[j])})
  }
 }
}
tabla('marcosKiore',A)
tabla('seriesHatu',B)
tabla('bloquesHatu',C)

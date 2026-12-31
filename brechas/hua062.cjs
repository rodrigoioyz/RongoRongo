'use strict'
// B837. Se distinguen componentes, grupos y segmentos orales.
const {tabla,assert}=require('./base.cjs')
const {series,ed,ok}=require('./tercera003.cjs')
const {forma}=require('./separacion3.cjs')
const {nombre,D}=require('./voz062.cjs')
const lista=L=>L.join('|')||'-'
const pares=[],ventanas=[],extremos=[]
for(const c of ed){
 const S=series(c)
 for(const {id,y} of D){
  const a=S.get(nombre(id,c)),g=a.filter(t=>t.k===1)
  const W=y.flatMap((w,i)=>w.includes(50)&&y[i+1]?.includes(76)?[i]:[])
  const G=a.flatMap((t,i)=>forma(c,t)==='62'&&forma(c,a[i+1])==='3'?[i]:[])
  const P=y.flatMap((w,i)=>w.includes(169)&&y[i+3]?.includes(209)?[i]:[])
  const F=g.flatMap((t,i)=>t.n===1&&t.x===700&&g[i+3]?.n===1&&g[i+3].x===60&&g[i+3].g-t.g===3?[i]:[])
  const refs=G.map(i=>a[i].ref+'/'+a[i+1].ref)
  pares.push({c,id,G:lista(refs),W:lista(W.map(i=>i+1)),nG:G.length,nW:W.length,
    con62:+a.some(t=>forma(c,t)==='62'),conHua:+y.some(w=>w.includes(50)),
    marcoG:lista(F.map(i=>g[i].ref)),marcoW:lista(P.map(i=>i+1))})
  for(const i of F)for(const j of P)for(let d=-1;d<=4;d++){
   const t=g[i+d],w=y[j+d]
   ventanas.push({c,id,d,ref:t?.ref||'-',grupo:t?.raw||'-',W:j+d+1,voz:w?.join('.')||'-'})
  }
  for(const i of G){
   // Controles independientes de la posición exacta de 062 y 003.
   extremos.push({c,id,ref:a[i].ref,hasta:a[i+1].ref,mismoGrupo:+(a[i].g===a[i+1].g),
    antes:a.slice(Math.max(i-3,0),i).map(t=>forma(c,t)||'?').join('.')||'-',
    despues:a.slice(i+2,i+5).map(t=>forma(c,t)||'?').join('.')||'-',
    W:lista(W.map(j=>j+1)),maro:lista(y.flatMap((w,j)=>w.includes(76)?[j+1]:[]))})
  }
 }
}
tabla('hua062',pares)
tabla('marco062',ventanas)
tabla('tramos062',extremos)

'use strict'
// B960. Contraste sujeto + complemento conservados, sin imponer 032/034 ni la figura humana.
const {D,voz}=require('./marcos226.cjs'),{tabla,assert}=require('./base.cjs')
const {imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const refs=["Bb4-025","Bb4-026","Bb4-027","Bb4-028","Bb4-029","Bb4-030","Bb5-028","Bb5-029","Bb5-030","Bb5-031","Bb5-032","Bb5-033","Bb11-024","Bb11-025","Bb11-026","Bb11-027","Bb11-028","Bb11-029","Bb11-030","Bb11-031","Ar6-043","Ar6-044","Ar6-045","Ar6-046","Ev8-034","Ev8-035","Ev8-036","Ev8-037","Ev8-038","Av4-064","Cr2-001","Cr2-002","Cr2-003","Cr2-004","Cr2-005","Cr2-006","Cr2-007","Cr2-008","Cr2-009","Cr2-010","Cr2-011","Cr2-012","Cr2-013","Cr2-014","Cr2-015","Cr2-016","Ba1-020","Ba1-021"]
if(require.main===module)tabla('muestras79',refs.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
// L y R son W asignados a los dos bordes externos, ambos de uno. Puede agruparse un par.
function repartir(l,L,r,R,min,max,visita,par=0){
 const w=[],G=Array.from({length:r-l-1},(_,j)=>l+1+j).filter(t=>t!==par+1||!par)
 function rec(i,j){
  if(i===G.length){if(j===R)visita(w);return}
  for(let n=min;n<=max;n++){
   const x=R-j-n,k=G.length-i-1
   if(x<k*min||x>k*max)continue
   for(let v=j;v<j+n;v++)w[v]=G[i]
   rec(i+1,j+n)
  }
 }
 rec(0,L+1)
}
module.exports={repartir}
if(require.main===module){
 const A=[],B=[]
 for(const [id,L,R,W,H,V] of [
 ['Bv4',[[26,34],[23,31],[22,30]],[[30,38],[35,47]],35,27,27],
 ['Bv5',[[30,37],[29,36],[27,32],[26,31]],[[34,43],[36,45],[37,46]],38,31,32]]){
  const {g,y}=D.find(t=>t.id===id),K=id==='Bv4'?35:39
  for(const [l,a] of L)for(const [r,b]of R)for(const [min,max]of [[1,2],[0,2],[1,3]]){
   const m={n:0,sujeto:0,planta:0,ambos:0,misma:0},s=new Set()
   repartir(l,a,r,b,min,max,w=>{
    const x=w[W],z=w[K]
    m.n++;m.sujeto+=+(x===H);m.planta+=+(z===V);m.ambos+=+(x===H&&z===V);m.misma+=+(x===z)
    s.add(x+'-'+z)
   })
   A.push({id,l,a,r,b,min,max,iz:g.find(t=>t.g===l).raw+'='+voz(y[a-1]),de:g.find(t=>t.g===r).raw+'='+voz(y[b-1]),W,K,H,V,...m,pos:[...s].join('|')||'-'})
  }
 }
 for(const {id,y,g}of D)for(const [i,t]of g.entries()){
  const u=g[i+1],j=t.xs.findIndex(x=>x===32||x===34)
  const hum=x=>x>=200&&x<400
  const junto=j>=1&&hum(t.xs[j-1]),separado=hum(t.xs.at(-1))&&u&&[32,34].includes(u.xs[0])
  if(!junto&&!separado)continue
  const zona=y.flatMap((w,k)=>k+1>=t.W-2&&k+1<=(separado?u.W:t.W)+2?[voz(w)]:[])
  B.push({id,ref:t.ref,grupo:t.raw,sig:separado?u.raw:'-',modo:junto?'unido':'separado',W:t.W,tagata:+zona.some(w=>/\btagata\b/.test(w)),poporo:+zona.some(w=>/\bpoporo\b/.test(w)),oho:+zona.some(w=>/\boho\b/.test(w)),zona:zona.join(' / ')})
 }
 tabla('huaga226',A);tabla('personaPlanta',B)
}

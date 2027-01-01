'use strict'
// B966. Examinar dos focos definidos por B962 y B965 antes de tratar la cercanía como traducción.
const {D,voz}=require('./marcos226.cjs'),{repartir}=require('./huaga226.cjs')
const {tabla,assert}=require('./base.cjs'),{imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const vis=["Ar3-033","Ar3-034","Ar3-035","Ar3-036","Ar3-037","Ar3-038","Ar3-039","Ar3-040","Ar3-041","Ar3-042","Ar3-043","Ar3-044","Ar3-045","Ar3-046","Ar3-047","Ar3-048","Ar3-049","Ar3-050","Ar3-063","Ar3-064","Ar3-065","Ar3-066","Ar3-067","Ar3-068","Bb4-031","Bb4-032","Bb4-033","Bb5-011","Bb5-012","Ba1-008"]
tabla('muestrasAa3',vis.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
const A=[],M=[]
for(const [id,W,L,R] of [
 ['Ca2',4,[[0,0],[3,3]],[[8,6],[9,7],[11,9]]],
 ['Ca2',8,[[8,6],[9,7],[3,3]],[[11,9],[13,11],[14,12]]],
 ['Ca2',10,[[9,7],[11,9]],[[13,11],[14,12],[16,14]]],
 ['Ca2',13,[[11,9],[13,11],[14,12]],[[16,14],[19,16]]],
 ['Aa3',39,[[32,37],[33,38]],[[39,45],[40,46]]],
 ['Aa3',42,[[33,38],[35,41]],[[39,45],[40,46]]],
 ['Aa3',49,[[40,46],[45,48]],[[53,61],[55,63]]],
 ['Aa3',51,[[40,46],[45,48]],[[53,61],[55,63]]],
 ['Aa3',73,[[64,69],[65,72]],[[67,74],[72,79],[74,81]]]
]){
 const {g,y}=D.find(r=>r.id===id),G=n=>g.find(t=>t.g===n)
 for(const [l,a] of L)for(const [r,b] of R)for(const [min,max]of [[1,2],[0,2]]){
  let n=0,ac=0,dist={}
  repartir(l,a,r,b,min,max,w=>{
   const k=w[W];n++;ac+=+G(k).xs.includes(226)
   dist[k]=(dist[k]||0)+1
  })
  A.push({id,W,texto:voz(y[W-1]),l,a,r,b,min,max,n,ac,gs:Object.entries(dist).map(([k,v])=>k+'='+G(+k).raw+'('+v+')').join('|')||'-',iz:l?G(l).raw+'='+voz(y[a-1]):'inicio',de:G(r).raw+'='+voz(y[b-1])})
 }
}
const {g,y}=D.find(t=>t.id==='Ca2')
for(let j=8;j<=16;j++){
 const t=g.find(t=>t.g===j)
 M.push({ref:t.ref,raw:t.raw,W:j-2,voz:voz(y[j-3]),centro:t.W})
}
tabla('bordes226',A);tabla('entreKea',M)

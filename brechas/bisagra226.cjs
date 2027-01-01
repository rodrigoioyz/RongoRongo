'use strict'
// B968. ¿Qué dice la voz en el puesto variable si se ocultan las palabras de interés?
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{D,voz}=require('./marcos226.cjs')
const {repartir}=require('./huaga226.cjs'),{ed}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const vis=["Ba9-012","Ba9-013","Ba9-014","Ba9-015","Ba9-016","Ba9-017","Ba9-018","Ba9-019","Ba9-020","Ba9-021","Ba9-022","Ba9-023","Bb3-008","Bb3-009","Bb3-010","Bb3-011","Bb3-012","Bb3-013","Bb3-014","Bb3-015","Bb3-016","Bb3-017","Bb3-018","Bb3-019","Pr9-015","Pr9-016","Pr9-017","Hr10-003","Hr10-004","Hr10-005","Qr9-040","Qr9-041","Qr9-042"]
tabla('calcosBr9',vis.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
const M=[],A=[],C=[],P=[]
for(const c of ed){
 const a=datos(c),F=[]
 for(const [id,v]of [['Br9',17],['Bv3',c==='T'||c==='D1'?15:13]]){
  const {g,y}=a.find(t=>t.id===id)
  const h=g.findIndex(t=>t.g===v)
  F.push(g.slice(h-4,h+6).map(t=>t.raw))
  for(let d=-4;d<=5;d++){
   const x=g[h+d],j=(id==='Br9'?22:16)+d
   C.push({c,id,G:x.g,grupo:x.raw,dist:d,W:j,formula:voz(y[j-1]),centro:x.W})
  }
 }
 assert.equal(F[0].filter((v,j)=>v===F[1][j]).length,9)
}
for(const {id,y}of D)for(let i=0;i<y.length-7;i++){
 const w=y.slice(i,i+8).map(voz)
 if(/\bnuku\b/.test(w[0])&&/\bmarama\b/.test(w[6]))P.push({id,W:i+1,toaAntes:+/\btoa\b/.test(w[5]),toaDespues:+/\btoa\b/.test(w[7]),central:w[2],tras:w[3],texto:w.join(' / ')})
}
for(const [id,k,w,L,R] of [
 ['Br9',17,22,[[15,20],[13,17],[11,15],[10,14]],[[21,26],[22,27],[24,30],[25,31]]],
 ['Bv3',13,16,[[11,14],[9,12],[8,11],[7,9]],[[17,20],[18,21],[19,22],[20,23]]]
]){
 const {g,y}=D.find(t=>t.id===id)
 for(const [l,a]of L)for(const [r,b]of R)for(const [min,max]of [[1,2],[0,2],[1,3],[0,3]]){
  const s={n:0,figura:0,mano:0,ambos:0,otra:0,fijos:0,conFijos:0}
  const u=new Set()
  repartir(l,a,r,b,min,max,z=>{
   const uno=z[w]===k,dos=z[w+1]===k+1
   // Posiciones interiores de nuku y marama si no fueron impuestas por los extremos.
   const f=(w-2===a||z[w-2]===k-2)&&(w+4===b||z[w+4]===k+4)
   s.n++;s.figura+=+uno;s.mano+=+dos;s.ambos+=+(uno&&dos);s.otra+=+(z[w+2]===k);s.fijos+=+f;s.conFijos+=+(f&&uno&&dos)
   u.add(z[w]+'-'+z[w+1])
  })
  A.push({id,l,a,r,b,min,max,iz:g.find(t=>t.g===l).raw+'='+voz(y[a-1]),de:g.find(t=>t.g===r).raw+'='+voz(y[b-1]),...s,pares:[...u].join('|')||'-'})
 }
 const dist=[]
 for(const [i,s]of y.entries())if(/\b(nuku|marama)\b/.test(voz(s)))dist.push([i+1,voz(s)])
 for(const [a,x]of dist)for(const [b,z]of dist)if(a<b&&/\bnuku\b/.test(x)&&/\bmarama\b/.test(z)){
  const u={n:0,ac:0}
  repartir(k-2,a,k+4,b,1,2,v=>{u.n++;u.ac+=+(v[w]===k&&v[w+1]===k+1)})
  M.push({id,a,b,dif:b-a,x,z,...u})
 }
}
tabla('paraleloBr9',C);tabla('limitesBr9',A);tabla('otrosExtremos',M);tabla('puentesNuku',P)

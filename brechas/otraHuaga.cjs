'use strict'
// B970. Separar ki te huaga del material contiguo sin usar hua o huaga como anclas.
const {D,voz}=require('./marcos226.cjs'),{tabla,assert}=require('./base.cjs'),{imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const {repartir}=require('./huaga226.cjs')
const refs=["Cv8-025","Cv8-026","Cv8-027","Cv8-028","Cv8-029","Cv8-030","Cv5-018","Cv5-019","Cv5-020","Cv5-021","Cv5-022","Cv5-023","Bb1-006","Bb1-007","Bb1-008","Bb1-009","Bb1-010","Bb1-011","Bb2-041","Bb2-042","Bb2-043","Bb2-044","Bb2-045","Bb2-046"]
tabla('calcosOtra',refs.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
const R=[],C=[]
for(const [id,k,w,h,L,H] of [
 ['Cb8',28,28,26,[[25,25],[26,26],[27,27]],[[29,29],[30,30],[31,31]]],
 ['Cb5',21,20,23,[[16,18],[17,19]],[[23,24],[24,25]]],
 ['Bv1',9,11,0,[[6,7],[7,9],[8,10]],[[10,12],[12,14],[14,15]]],
 ['Bv2',44,52,54,[[40,48],[41,49]],[[46,55],[47,56],[48,57],[49,58],[49,59]]]
]){
 const {g,y}=D.find(t=>t.id===id)
 const G=n=>g.find(t=>t.g===n)
 assert.equal(G(k).raw,'6.74')
 assert(voz(y[w-1]).includes('ki te huaga'))
 for(const [l,a]of L)for(const [r,b]of H)for(const [min,max]of [[1,2],[0,2],[1,3]]){
  const z={n:0,huaga:0,hua:0,previa:0,serie:0,compuesto:0}
  const f=new Set()
  repartir(l,a,r,b,min,max,v=>{
   const q=v[w]===k,u=w-1===a?l:v[w-1],e=u===k-1
   z.n++;z.huaga+=+q;z.hua+=+(!!h&&v[h]===k)
   z.previa+=+e;z.serie+=+(q&&e);z.compuesto+=+(id==='Bv2'&&q&&e&&v[h]===k+1)
   f.add(u+'-'+v[w])
   if(id==='Bv2'&&l===40&&r===47&&min===1&&max===2)C.push({n:z.n,GporW:v.slice(49,56).join(' '),rere:v[51],huaga:v[52],kahui:v[53],hua:v[54]})
  })
  R.push({id,l,a,r,b,min,max,iz:G(l).raw+'='+voz(y[a-1]),de:r>g.length?'fin':G(r).raw+'='+voz(y[b-1]),k,w,h,...z,pares:[...f].join('|')||'-'})
 }
}
tabla('otraHuaga',R);tabla('cierreBv2',C)

'use strict'
// B1001. Inspección posterior al contraste fijo. Orden de la voz, G originales.
const {tabla,assert}=require('./base.cjs'),{L,voz,hh}=require('./rastroHoi.cjs')
const {repartir}=require('./huaga226.cjs'),{señal}=require('./cruce256.cjs')
const {imagen,git}=require('./calcosMoko.cjs')
const refs=["Ev8-023","Ev8-024","Ev8-025","Ev8-026","Ev8-027","Ev8-028","Ev8-029","Ev8-030","Ev8-031","Ev8-032","Ev8-034","Ev8-035","Ev8-036","Ev8-037","Ev8-038","Ev8-039","Ev8-040","Ev8-041","Ev8-042","Ev8-043","Cv11-023","Cv11-024","Cv11-025","Cv11-026","Cv11-027","Cv11-028","Cr3-016","Cr3-017","Cr3-018","Cr3-019","Cr3-020","Cr3-021","Cr3-022","Ba10-001","Ba10-002","Ba10-003","Ba10-004","Ba10-007","Ba10-008","Ba10-009","Ba10-010","Ba10-011","Av8-012","Av8-013","Av8-015","Av8-016","Ar2-070","Ar2-071","Ar2-072","Ar2-073","Ar2-074","Ar2-076","Ar2-077","Ar2-078","Ar2-079","Ar2-080","Ar2-081","Ar2-082","Av2-041","Av2-042","Av2-043","Av2-044","Av2-046","Av2-048","Av2-049","Av2-050","Av2-051","Av4-027","Av4-028","Av4-029","Av4-031","Av4-032","Av4-033","Av4-035","Av4-036","Av4-037","Ar8-034","Ar8-035","Ar8-036","Ar8-037","Ar8-038","Ar8-039","Ar8-040","Ar8-041","Ar8-043","Ar8-044","Ar8-045","Ar8-046","Ba6-040","Ba6-041","Ba6-042","Ba6-044","Ba6-045","Ba6-046","Ar6-048","Ar6-049","Ar6-050","Ar6-051","Ar6-053","Ar6-054"]
const U=[],V=[],F=[],R=[]
for(const [c,lineas] of Object.entries(L)){
 for(const {id,g,y} of lineas){
  const triples=y[0].filter(x=>[2,4].every(i=>y[i]?.includes(x))&&[1,3].every(i=>!y[i]?.includes(x)))
  const triple=[2,4].every(i=>g[i]?.raw===g[0].raw)&&[1,3].every(i=>g[i]?.raw!==g[0].raw)
  U.push({c,id,grupos:g.slice(0,5).map(t=>t.raw).join(' '),triple:+triple,voz:voz([...new Set(triples)])||'-',ambos:+(triple&&triples.length>0)})
  if(c==='RRC')for(const [j,w]of y.entries())if(señal.D(w)){
   const lista=g.filter(t=>t.xs.includes(256)),dist=lista.map(t=>Math.abs(t.W-j-1))
   V.push({id,W:j+1,voz:voz(w),tagata:+voz(w).split(' ').includes('tagata'),rima:+voz(w).split(' ').includes('rima'),d256:lista.length?Math.min(...dist):'-',posiciones:lista.map(t=>t.ref+'~'+t.W).join(' ')||'-'})
  }
  if(['Br10','Ev8','Cb11'].includes(id)){
   if(id==='Br10')assert(!y.some(w=>hh(w)||señal.D(w)))
   const ini=id==='Cb11'?21:0,fin=id==='Ev8'?23:id==='Br10'?11:30
   for(let j=ini;j<fin;j++)F.push({c,id,ordinal:j+1,G:g[j]?.g??'-',raw:g[j]?.raw??'-',totalG:g.length,W:j+1,voz:voz(y[j]),totalW:y.length})
  }
 }
 const {g}=lineas.find(t=>t.id==='Ev8')
 const i=g.findIndex(t=>t.xs.includes(c==='RRC'?256:254))+1
 const r=g.findIndex(t=>t.xs.includes(755))+1
 assert.equal(i,c==='RRC'?11:9)
 for(const [l,a]of [[i-4,5],[i-3,6],[i-1,8]])for(const [min,max] of [[1,2],[0,2],[1,3]]){
  const b={c,i,G:g[i-1].g,l,a,r,W:19,min,max,n:0,W9:0,W9solo:0,W9y10:0}
  repartir(l,a,r,19,min,max,w=>{
   b.n++
   if(w[9]===i){b.W9++;if(w[8]!==i&&w[10]!==i)b.W9solo++;if(w[10]===i)b.W9y10++}
  })
  R.push(b)
 }
}
assert.equal(V.length,16)
tabla('principios256',U);tabla('iri256',V);tabla('orden256',F);tabla('limites256',R)
tabla('vecinos256',refs.map(ref=>({ref,git:git(imagen(ref))})))

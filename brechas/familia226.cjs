'use strict'
// B961. Bv11. Probar alternativas de Barthel sin imponer las voces de parentesco ni oho.
const {repartir}=require('./huaga226.cjs'),{tabla,assert}=require('./base.cjs'),{D,voz}=require('./marcos226.cjs')
const {y,g}=D.find(s=>s.id==='Bv11'),R=[],E=[]
assert.equal(g.slice(25,29).map(t=>t.raw).join(' '),'226 226 755 755')
const enPar=x=>x===26||x===27
for(const [l,L]of [[25,29],[24,28],[23,26]])for(const [r,H]of [[30,34],[31,35],[31,37],[33,40]])for(const [min,max]of [[1,2],[0,2],[0,3]])for(const juntos of [0,1])for(const tara of [0,1]){
 const A={n:0,orden:0,alguno:0,verbo:0,ambas:0,ninguna:0,dosTara:0}
 repartir(l,L,r,H,min,max,w=>{
  if(tara&&![28,29].includes(w[32]))return
  const orden=w[30]===26&&w[31]===27,alguno=enPar(w[30])||enPar(w[31]),verbo=enPar(w[33])
  A.n++;A.orden+=+orden;A.alguno+=+alguno;A.verbo+=+verbo;A.ambas+=+(alguno&&verbo);A.ninguna+=+(!alguno&&!verbo)
  A.dosTara+=+(w[32]===28||w[32]===29)
  if(l===25&&r===30&&!tara&&max===2)E.push({min,juntos,reparto:w.slice(30,34).join(' '),orden:+orden,alguno:+alguno,verbo:+verbo,tara:+[28,29].includes(w[32])})
 },juntos?28:0)
 R.push({l,L,r,H,iz:g[l-1].raw+'='+voz(y[L-1]),de:g[r-1].raw+'='+voz(y[H-1]),min,max,juntos,tara,...A})
}
const F=[]
for(const {id,y,g}of D)for(let [j,w]of y.entries())if(/\b(atariki|tahina|matua|nuahine)\b/.test(voz(w))){
 const cerca=g.filter(t=>Math.abs(t.W-j-1)<=2&&t.xs.includes(226))
 F.push({id,W:j+1,texto:voz(w),n:cerca.length,grupos:cerca.map(t=>t.ref).join('|')||'-'})
}
tabla('familia226',R);tabla('cortesFamilia',E);tabla('nombresFamilia',F)

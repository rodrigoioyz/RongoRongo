'use strict'
// B931. Los bordes se disparan por el signo exterior y por el vocabulario exterior.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{S,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs')
const vis=["Er7-007","Er7-008","Er7-009","Er7-010","Er7-011","Er7-012","Er7-013","Er7-014","Er7-015","Pv10-013","Pv10-014","Bb6-022","Bb6-023","Bb6-024","Bb5-011","Ar2-035","Ar2-037","Ar2-053","Ar2-055","Ev6-036","Ev6-035","Bb8-023","Bb8-024","Bb8-025","Bb8-026","Cr9-015","Cr9-017","Bb4-024","Bb4-025","Bb4-026"]
const forma=w=>w.length===1&&w[0]===802?'moea':glosa(w)
const en=(t,x)=>t.xs.length===1&&t.xs[0]===x
const graf=[],voz=[],pares=[],cortes=[]
for(const c of ed){
 for(const {id,y,g} of datos(c)){
  for(let j=1;j<g.length-1;j++)if(en(g[j-1],92)&&en(g[j+1],670))
   graf.push({c,id,ref:g[j].ref,centro:g[j].raw})
  if(c==='RRC')for(let i=0;i<y.length;i++)if(forma(y[i]).split(' ').includes('pepe'))
   for(let k=i+1;k<=i+5&&k<y.length;k++)if(/^(hakamoe|moea|moe)$/.test(forma(y[k])))
    voz.push({id,a:i+1,b:k+1,izq:forma(y[i]),medio:y.slice(i+1,k).map(forma).join(' / '),der:forma(y[k])})
  if(id==='Ev6'){
   const b=g.findIndex(t=>en(t,53)),p=y.findIndex(w=>forma(w)==='ua')
   assert.equal(b,2);assert.equal(p,4)
   for(let j=1;j<p;j++)cortes.push({c,fin:j,g1:g[0].raw,g2:g[1].raw,uno:y.slice(0,j).map(forma).join(' / '),dos:y.slice(j,p).map(forma).join(' / ')})
  }
 }
 for(const [id,L]of S[c])for(let j=0;j<L.length;j++){
  const t=L[j]
  if(t.k!==1)continue
  const xs=L.slice(j,j+t.n).map(z=>z.x)
  if(xs.includes(50)&&xs.includes(6)||c==='RRC'&&t.ref==='Pv10-013')
   pares.push({c,id,ref:t.ref,raw:t.raw,antes:L[j-1]?.raw??'-',despues:L[j+t.n]?.raw??'-'})
 }
}
tabla('calcosExtraTrama',vis.map(ref=>({ref,raw:S.RRC.get(ref.split('-')[0]).find(t=>t.ref===ref).raw,git:git(imagen(ref))})))
tabla('entrePepe',voz)
tabla('entre092',graf)
tabla('manos050',pares)
tabla('cortesEv6',cortes)

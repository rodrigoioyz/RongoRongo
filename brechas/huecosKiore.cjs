'use strict'
// B887. Formar las listas sin mirar la identidad de las dos figuras acompañantes
// ni las palabras en los huecos. Conservar solo líneas con igual número y sin solape.
const {tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const cobertura=[],enlaces=[],excepciones=[]
for(const c of ed)for(const {id,y,g} of datos(c)){
 const L=y.map(palabras)
 const O=L.flatMap((a,j)=>j+3<L.length&&a.includes('hokohuki')&&!L[j+1].includes('hokohuki')&&L[j+2].includes('hokohuki')?[j]:[])
 const G=g.flatMap((t,i)=>t.x===4&&g[i+1]?.x===22&&t.corte===g[i+1].corte?[i]:[])
 const igual=O.length===G.length&&G.length>0,solape=O.some((j,i)=>i>0&&j-O[i-1]<4)
 if(G.length||O.length)cobertura.push({c,id,nG:G.length,nW:O.length,G:G.map(i=>g[i].g).join('/'),W:O.map(j=>j+1).join('/'),solape:+solape,incluida:+(igual&&!solape)})
 if(igual&&!solape)G.forEach((i,n)=>{
  const j=O[n],a=g[i],b=g[i+1]
  enlaces.push({c,id,G:a.g,primero:a.raw,segundo:b.raw,x:a.xs[1]||'-',z:b.xs[1]||'-',W:j+1,delta:j+1-a.W,
   uno:glosa(y[j]),dos:glosa(y[j+1]),tres:glosa(y[j+2]),cuatro:glosa(y[j+3]),kiore1:+L[j+1].includes('kiore'),kiore2:+L[j+3].includes('kiore')})
 })
 if(c==='RRC')for(let j=0;j<L.length;j++)if(L[j].some(w=>w==='rero'||w==='rerorero')||L[j].includes('kiore')||L[j].includes('hakarava')){
  const cerca=g.filter(t=>Math.abs(t.W-j-1)<=2)
  excepciones.push({id,W:j+1,voz:glosa(y[j]),g:cerca.map(t=>t.g+'='+t.raw).join(' '),n670:cerca.filter(t=>t.xs.includes(670)).length})
 }
}
assert(enlaces.filter(t=>t.id==='Er8').length===16)
tabla('coberturaKiore',cobertura)
tabla('huecosKiore',enlaces)
tabla('otrosKiore',excepciones)

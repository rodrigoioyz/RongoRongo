'use strict'
// B879. Fijar dos anclas contiguas y revelar ambos lados del primer puesto.
const {tabla}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {datos}=require('./cierresIhe.cjs')
const {ok,ed}=require('./tercera003.cjs')
const a=[],b=[]
for(const c of ed)for(const {id,g,y} of datos(c)){
 const voz=y.flatMap((w,i)=>i&&w.includes(6)&&y[i+1]?.some(t=>[47,211].includes(t))?[i]:[])
 const graf=g.flatMap((t,i)=>i&&t.x===1&&t.n===1&&[2,20].includes(g[i+1]?.x)&&ok(g[i-1].x)&&g[i-1].corte===g[i+1].corte?[i]:[])
 if(!voz.length&&!graf.length)continue
 const igual=voz.length===graf.length
 a.push({c,id,nW:voz.length,nG:graf.length,igual:+igual,W:voz.map(i=>i+1).join('/'),G:graf.map(i=>g[i].g).join('/')})
 if(!igual)continue
 for(const [j,i] of voz.entries()){
  const k=graf[j],t=g[k-1]
  b.push({c,id,primero:t.g,raw:t.raw,G:g[k].g,fin:g[k+1].raw,Wprev:i,voz:glosa(y[i-1]),W:i+1,medio:glosa(y[i]),final:glosa(y[i+1]),ihe:+y[i-1].includes(95),rei:+y[i-1].includes(194),desfase:g[k].W-(i+1)})
 }
}
tabla('cierreHenua',b)
tabla('coberturaHenua',a)

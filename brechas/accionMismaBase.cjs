'use strict'
// B906. Sobre las clases ya cerradas de B893. Enumeración exhaustiva en los estratos variables.
const {tabla,assert}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const fs=require('node:fs')
const formas=Object.fromEntries(fs.readFileSync(__dirname+'/rasgosPunta.tsv','utf8').trim().split(/\r?\n/)
 .map(t=>t.split('\t')).filter(t=>t[0]==='b4'&&['B','D'].includes(t[4])).map(t=>[t[2],t[4]]))
const L=datos('RRC').flatMap(({id,y,g})=>g.filter(t=>formas[t.ref]).map(t=>({id,y,t,forma:formas[t.ref]})))
const pruebas={marca:['ka','ku','kua'],mov:['oho','tu','tuu','hakatu','hakatuu','rave'],det:['te','to','tona']}
const estratos={base:q=>q.t.x,pieza:q=>q.t.x+'-'+q.id[0],linea:q=>q.t.x+'-'+q.id}
const detalles=[],resultados=[],grupos=[]
const suma=a=>a.reduce((s,v)=>s+v,0)
function posibles(a,k,i=0){
 if(k===0)return [0]
 if(a.length-i<k)return []
 return [...posibles(a,k-1,i+1).map(z=>z+a[i]),...posibles(a,k,i+1)]
}
for(const [criterio,clave] of Object.entries(estratos)){
 const G=Object.entries(Object.groupBy(L,clave)).filter(([k,v])=>new Set(v.map(q=>q.forma)).size===2)
 for(const r of [0,1,2])for(const [tipo,pal] of Object.entries(pruebas)){
  let dist=[0],D=0,B=0,d=0,b=0
  for(const [k,A] of G){
   const a=A.map(({id,t,y,forma})=>{
    const w=y.slice(Math.max(0,t.W-1-r),t.W+r)
    const h=+w.some(v=>palabras(v).some(x=>pal.includes(x)))
    if(criterio==='base')detalles.push({id,ref:t.ref,forma,raw:t.raw,W:t.W,centro:glosa(y[t.W-1]),r,tipo,h})
    return h
   })
   const n=A.filter(q=>q.forma==='D').length,x=suma(a.filter((v,i)=>A[i].forma==='D'))
   D+=n;d+=x;B+=a.length-n;b+=suma(a)-x
   const sub=posibles(a,n)
   grupos.push({criterio,k,r,tipo,D:n,d:x,B:a.length-n,b:suma(a)-x,asignaciones:sub.length})
   dist=dist.flatMap(x=>sub.map(h=>h+x))
  }
  const m=suma(dist),n=dist.length
  resultados.push({criterio,r,tipo,estratos:G.length,D,d,B,b,espD:+(m/n).toFixed(4),N:n,
   mayorIgual:dist.filter(x=>x>=d).length,menorIgual:dist.filter(x=>x<=d).length,
   bilateral:dist.filter(x=>Math.abs(x*n-m)>=Math.abs(d*n-m)).length})
 }
}
assert(resultados[0].D+resultados[0].B===17&&resultados[0].N===1144)
tabla('accionMismaBase',resultados)
tabla('detalleAccionBase',detalles)
tabla('estratosAccion',grupos)
// Control editorial. El único componente oculto es el último y se conserva la forma de la base.
const finales=[]
for(const c of ['T','D1','D2']){
 const a=datos(c).flatMap(({id,y,g})=>g.filter(t=>t.n===2&&[6,64].includes(t.xs[1])&&t.x>0&&t.x<999)
  .map(t=>({id,t,w:y[t.W-1],base:t.raw.split(/[.:]/)[0].replace(/^0+/,'')})))
 for(const {id,t,w,base} of a){
  const resto=a.filter(q=>q.t.x===t.x&&q.t.xs[1]!==t.xs[1])
  if(!resto.length)continue
  finales.push({c,id,ref:t.ref,raw:t.raw,base,fin:t.xs[1],literal:+resto.some(q=>q.base===base),
    linea:+resto.some(q=>q.base===base&&q.id===id),centro:t.W,W:glosa(w),
    marca:+palabras(w).some(x=>pruebas.marca.includes(x))})
 }
}
tabla('finalesAccion',finales)

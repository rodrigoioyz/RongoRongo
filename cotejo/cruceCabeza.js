'use strict'
const {matrices,T,falta}=require('./tramo450'),{salida}=require('./base')
const familia=id=>/^[HPQ]/.test(id)?'HPQ':/^[GK]/.test(id)?'GK':id[0]
const claro=a=>!!a?.length&&a.every(x=>!falta(x))
function filas(m){
 return m.flatMap(([id,g])=>g.map((a,i)=>{
  const u=g[i-2],v=g[i-1]
  const X=claro(v)?Number(v.includes(3)):null
  const A=claro(u)&&claro(v)?Number(!!X&&u.includes(3)):null
  const B=claro(v)?Number(v.includes(670)||v.includes(671)):null
  const y=a.length===1?a[0]:-1
  return {id,G:i+1,f:familia(id),u,v,a,X,A,B,b:v?.find(x=>x===670||x===671)||0,
   claro:claro(a),fig:y===99||y===522,y:Number(y===99)}
 }))
}
function cuenta(l){
 return [l.length,l.filter(r=>r.y).length,l.filter(r=>r.fig&&!r.y).length]
}
const subconjunto=(l,k)=>l.filter(t=>t.claro&&t[k]!==null&&t.B!==null)
function tabla(l,k){
 const z=subconjunto(l,k)
 return Object.fromEntries(['00','10','01','11'].map(c=>[c,cuenta(z.filter(t=>''+t[k]+t.B===c))]))
}
function resumen(m){
 const l=filas(m),validos=subconjunto(l,'A')
 const casos=l.filter(t=>t.fig&&(t.B||t.X||t.A))
 const soloB=l.filter(t=>t.claro&&t.B===1)
 const ficha=t=>[t.id,t.G,t.b,t.a,t.X,t.A]
 return {total:cuenta(l),dos:tabla(l,'A'),uno:tabla(l,'X'),validos:cuenta(validos),
  porB:[670,671].map(x=>({x,sin3:cuenta(soloB.filter(t=>t.b===x&&!t.X)),con3:cuenta(soloB.filter(t=>t.b===x&&t.X))})),
  casos:casos.map(t=>({...t,letras:m===matrices[0]?T[t.id].split('-').slice(Math.max(0,t.G-3),t.G):undefined})),
  sinDos:l.filter(t=>t.fig&&t.A===null).map(t=>[t.id,t.G,t.a,t.u,t.v]),
  otros:soloB.filter(t=>!t.fig).map(ficha),parciales:l.filter(t=>t.B===1&&!t.claro).map(ficha),
  repeticiones:l.filter(t=>t.B===1&&t.X===1).map(ficha),
  sinFamilias:Object.fromEntries([...new Set(validos.map(t=>t.f))].map(c=>[c,tabla(validos.filter(t=>t.f!==c),'A')]))}
}
module.exports={filas,subconjunto,cuenta,tabla,claro,familia}
if(require.main===module)salida('cruceCabeza',{datos:matrices.map(resumen)})

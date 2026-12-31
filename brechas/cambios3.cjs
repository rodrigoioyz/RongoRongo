'use strict'
// B824. Se oculta el centro completo antes de preguntar por su terminación.
const {tabla}=require('./base.cjs')
const {series,ed,ok}=require('./tercera003.cjs')
const {forma}=require('./separacion3.cjs')
function* completos(c){
 for(const [id,a] of series(c)){
  let r=[]
  for(const [i,t] of a.entries()){
   if(t.k>1)continue
   const v=a.slice(i,i+t.n)
   if(t.k!==1||!v.every(z=>ok(z.x))){
    if(r.length)yield r
    r=[]
    continue
   }
   const campos=v.map(z=>forma(c,z)),s=campos.join('.')
   r.push({...t,i,a,campos,s,fin:v.at(-1).x===3&&v.length>1,base:v.at(-1).x===3?campos.slice(0,-1).join('.'):s})
  }
  if(r.length)yield r
 }
}
module.exports={completos}
if(require.main===module){
 const casos=[],sumas=[],omisiones=[]
 for(const c of ed){
  const r=[...completos(c)].flat()
  for(const ancho of [2,3,4,5]){
   const m=new Map(),p=[]
   for(const t of r){
    if(t.i<ancho||t.i+t.n+ancho>t.a.length)continue
    const u=t.a.slice(t.i-ancho,t.i),v=t.a.slice(t.i+t.n,t.i+t.n+ancho)
    if(!u.concat(v).every(z=>ok(z.x)))continue
    const f=w=>w.map(z=>forma(c,z)).join(' ')
    const marco=f(u)+' _ '+f(v)
    if(!m.has(marco))m.set(marco,[])
    const fin=t.s.endsWith('.3')
    for(const z of m.get(marco)){
     if(z.id[0]===t.id[0]||z.s===t.s)continue
     const a=z.s.endsWith('.3')
     p.push({c,ancho,marco,ref1:z.ref,g1:z.raw,ref2:t.ref,g2:t.raw,finales:+a + +fin})
    }
    m.get(marco).push(t)
   }
   const n=k=>p.filter(t=>t.finales===k).length
   sumas.push({c,ancho,pares:p.length,ninguno:n(0),uno:n(1),dos:n(2),marcosCon3:new Set(p.filter(t=>t.finales).map(t=>t.marco)).size})
   casos.push(...p.filter(t=>t.finales||ancho===4))
  }
  // Misma base sin cambiar las demás partes. Incluye .3u en el control de omisiones.
  for(const [izq,der] of [[1,1],[0,3],[3,0]]){
   const m=new Map()
   for(const b of completos(c))for(let j=izq;j+der<b.length;j++){
    const t=b[j]
    if(!t.base||t.campos.slice(0,-1).some(k=>parseInt(k)===3))continue
    const marco=b.slice(j-izq,j).map(z=>z.s).join(' ')+' _ '+b.slice(j+1,j+1+der).map(z=>z.s).join(' ')
    const k=t.base+' / '+marco
    if(!m.has(k))m.set(k,[])
    for(const z of m.get(k)){
     if(t.id[0]===z.id[0]||t.fin===z.fin)continue
     const [u,v]=t.fin?[t,z]:[z,t]
     omisiones.push({c,izq,der,marco,con:u.ref,grupo:u.raw,sin:v.ref,otro:v.raw,siguienteSin:v.a[v.i+v.n]?.raw??'-',siguienteCon:u.a[u.i+u.n]?.raw??'-'})
    }
    m.get(k).push(t)
   }
  }
 }
 tabla('cambios3',casos)
 tabla('margenesCambio3',sumas)
 tabla('faltas3',omisiones)
}

'use strict'
// B869. Proyección sin leer las palabras y contraste de otras piezas sin voz.
const {tabla,assert}=require('./base.cjs')
const {filas,glosa,S}=require('./tupu.cjs')
const {orden}=require('./numeroLocal.cjs')
const {m}=require('./basesAccion.cjs')
const {ed}=require('./tercera003.cjs')
const marcas=w=>w.includes(184)||w.includes(427)
const pos=[],res=[],voces=[],marco=[],cotejo=[]
for(const {id,y} of filas){
 const a=orden(id,'RRC')
 for(let i=0;i<a.length;i++){
  const t=a[i]
  let forma=t.raw==='8.8'?'unidos':t.raw==='8.256.8'?'intercalados':t.raw==='8'?'simple':''
  if(!forma)continue
  const ambos=t.raw==='8'&&a[i+1]?.raw==='8'&&t.corte===a[i+1].corte
  if(ambos)forma='libres'
  const W=Math.floor((i+(ambos?1:0.5))*y.length/a.length)+1
  const p={id,ref:t.ref,G:ambos?t.g+'/'+a[i+1].g:String(t.g),forma,W,conf:m[t.ref].confidence}
  for(let j=-2;j<=2;j++)p['W'+(j>0?'+':'')+j]=glosa(y[W+j-1]||[])
  pos.push(p)
  if(ambos)i++
 }
 for(const [i,w] of y.entries())if(marcas(w)||w.includes(370)){
  const L=pos.filter(t=>t.id===id).map(t=>({t,d:Math.abs(t.W-i-1)})).sort((a,b)=>a.d-b.d)
  const mas=L.filter(t=>t.d===L[0]?.d)
  voces.push({id,W:i+1,voz:glosa(w),hetu:+marcas(w),pipiri:+w.includes(370),erua:+w.includes(345),distancia:mas[0]?.d??'-',referencias:mas.map(z=>z.t.ref).join('/'),formas:mas.map(z=>z.t.forma).join('/')})
 }
 for(const c of ed){
  const g=orden(id,c)
  for(const [i,t] of g.entries())if(c==='RRC'?t.raw==='8.8':t.n===1&&t.x===80){
   const W=Math.floor((i+.5)*y.length/g.length)+1
   cotejo.push({c,id,ref:t.ref,raw:t.raw,W,antes:g[i-1]?.raw||'',despues:g[i+1]?.raw||'',hetu:y.flatMap((w,j)=>marcas(w)?[j+1]:[]).join('/'),pipiri_hetu:y.flatMap((w,j)=>marcas(w)&&w.includes(370)?[j+1]:[]).join('/')})
  }
 }
}
for(const muestra of ['todo','sin_Aa7','sin_A'])for(const forma of ['simple','libres','unidos','intercalados'])for(const radio of [0,1,2,3]){
 const L=pos.filter(t=>t.forma===forma&&(muestra==='todo'||(muestra==='sin_Aa7'?t.id!=='Aa7':t.id[0]!=='A')))
 const cuenta=f=>L.filter(t=>filas.find(z=>z.id===t.id).y.some((w,i)=>Math.abs(i+1-t.W)<=radio&&f(w))).length
 res.push({muestra,forma,radio,n:L.length,lineas:new Set(L.map(t=>t.id)).size,hetu:cuenta(marcas),pipiri_hetu:cuenta(w=>marcas(w)&&w.includes(370)),hetu_erua:cuenta(w=>marcas(w)&&w.includes(345)),ahi_erua:cuenta(w=>w.includes(91)&&w.includes(345)),avaga:cuenta(w=>w.includes(515))})
}
for(const [id,L] of S.RRC){
 const g=L.filter(t=>t.k===1)
 for(const [i,t] of g.entries()){
  const u=g[i-1],v=g[i+1],doble=t.raw==='8.8'
  const marco2=!!(u&&v&&u.g===t.g-1&&v.g===t.g+1&&/(^|\.)2b$/.test(u.raw)&&v.raw==='4')
  if(doble||marco2)marco.push({id,ref:t.ref,antes:u?.raw||'',centro:t.raw,despues:v?.raw||'',doble:+doble,marco:+marco2,conf:m[t.ref].confidence})
 }
}
assert(pos.filter(t=>t.forma==='unidos').length===15,'RRC 008.008')
// Emparejamiento monótono de cardinalidad máxima, sin reutilizar G o W.
// Con radio constante, el primer par admisible deja el mayor sufijo disponible.
const uno=[]
for(const radio of [0,1,2,3])for(const {id} of filas){
 const w=voces.filter(t=>t.id===id&&t.hetu&&t.pipiri)
 const g=pos.filter(t=>t.id===id&&['unidos','intercalados'].includes(t.forma))
 let j=0
 for(const v of w){
  while(g[j]&&g[j].W<v.W-radio)j++
  const t=g[j]&&g[j].W<=v.W+radio?g[j++]:null
  uno.push({radio,id,W:v.W,voz:v.voz,ref:t?.ref||'',forma:t?.forma||'',centro:t?.W??'',distancia:t?Math.abs(t.W-v.W):'-'})
 }
}
tabla('estrellasPares',uno)
tabla('estrellas',res)
tabla('estrellasPos',pos)
tabla('estrellasVoz',voces)
tabla('estrellasMarco',marco)
tabla('estrellas080',cotejo)

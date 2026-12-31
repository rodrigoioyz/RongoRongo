'use strict'
// B835. Sensibilidad por línea. Ninguna línea cuenta dos veces en una columna.
const {tabla,assert}=require('./base.cjs')
const {series,ed}=require('./tercera003.cjs')
const {forma}=require('./separacion3.cjs')
const {corpus}=require('./anclaKokore.cjs')
const M=[...corpus()],D=M.filter(r=>r.c==='D1')
const nombre=(id,c)=>c==='RRC'?id.replace(/^([AC])a/,'$1r').replace(/^([AC])b/,'$1v').replace(/^Br/,'Ba').replace(/^Bv/,'Bb'):c==='D2'?M.find(r=>r.id===id&&r.c===c).nombre:id
const f62=[202,222,232,242,262,282,292,302,322,382,402,442,482,487,602,622,732,742,752]
const f10=[173,182,185,188,205,225,235,245,275,285,295,305,325,365,375,385,395,405,415,445,455,465,505,535,541,575,579,583,585,595,605,625,648,669,675,695,723,735,745]
const par=(w,a,b)=>w.some((x,i)=>x===a&&w[i+1]===b)
const voces={hahau:w=>w.includes(81),conMaro:w=>w.includes(81)&&w.includes(76),
 conHia:w=>par(w,81,72),otro81:w=>w.includes(81)&&!w.includes(76)&&!par(w,81,72),
 dudosa384:w=>w.includes(384),ambasEtiquetas:w=>w.includes(384)||w.includes(81),
 hauHia:w=>par(w,66,72),hauTea:w=>par(w,66,189),mau:w=>w.includes(64),
 huki:w=>w.includes(110),maro:w=>w.includes(76),hua:w=>w.includes(50)}
module.exports={nombre,voces,D,M,f62,f10}
if(require.main===module){
const filas=[],totales=[]
for(const c of ed){
 const S=series(c),datos=[]
 for(const {id,y} of D){
  const linea=nombre(id,c),a=S.get(linea)
  assert(a,linea)
  const g=a.map(t=>forma(c,t)),p=k=>+g.includes(String(k))
  const graf={g59:p(59),g62:p(62),g10:p(10),g3:p(3),g6:p(6),
   g62_3:+a.some((t,i)=>g[i]==='62'&&g[i+1]==='3'&&t.k<t.n)}
  // Aproximación por clase numérica A1/A3. No se fuerza una equivalencia de RRC.
  if(c!=='RRC')Object.assign(graf,{A3:+[62,...f62].some(p),A1:+[10,...f10].some(p)})
  const W=Object.fromEntries(Object.entries(voces).map(([k,f])=>[k,y.flatMap((v,i)=>f(v)?[i+1]:[])]))
  filas.push({c,id,linea,...graf,A3:graf.A3??'-',A1:graf.A1??'-',...Object.fromEntries(Object.entries(W).map(([k,w])=>[k,w.join(',')||'-']))})
  if(id!=='Bv12')datos.push({id,graf,W})
 }
 assert.equal(datos.length,82)
 for(const voz in voces){
  const si=datos.filter(d=>d.W[voz].length),no=datos.filter(d=>!d.W[voz].length)
  const count=L=>Object.fromEntries(Object.keys(datos[0].graf).map(k=>[k,L.reduce((s,d)=>s+d.graf[k],0)]))
  for(const [tipo,L] of [['presente',si],['ausente',no]])totales.push({c,voz,tipo,n:L.length,...count(L),A3:count(L).A3??'-',A1:count(L).A1??'-'})
 }
}
tabla('voz062',filas)
tabla('control062',totales)
}

'use strict'
// B891. Contextos gráficos con y sin voz. No se emplean palabras en la búsqueda.
const {tabla,assert}=require('./base.cjs')
const {ed,ok,config,etiqueta}=require('./tercera003.cjs')
const {S}=require('./tupu.cjs')
const resumen=[],detalle=[],mejores=[]
for(const c of ed){
 const ids=S[c]
 function banda(a,i,r){
  if(i<r||i+r>=a.length)return null
  const v=a.slice(i-r,i+r+1)
  if(v.some(t=>!ok(t.x)))return null
  const patron=v.map((t,j)=>j===r?'X':t.x).join(' ')
  return {v,patron,cfg:config(v)}
 }
 const bolsa=new Map()
 for(const [id,a] of ids)for(const [i,t] of a.entries()){
  const h=banda(a,i,1)
  if(!h)continue
  const k=h.patron
  if(!bolsa.has(k))bolsa.set(k,[])
  bolsa.get(k).push({id,a,i,t,h})
 }
 let count=0
 for(const [patron,U] of bolsa)for(const u of U.filter(t=>t.t.x===4)){
  count++
  for(const q of U){
   if(q.t.x===4||u.id===q.id&&Math.abs(q.i-u.i)<3)continue
   let r=1,rc=0,w=u.h,z=q.h
   if(w.cfg===z.cfg)rc=1
   while(true){
    const R=r+1,l=banda(u.a,u.i,R),m=banda(q.a,q.i,R)
    if(!l||!m||l.patron!==m.patron||(u.id===q.id&&Math.abs(q.i-u.i)<2*R+1))break
    if(rc===r&&l.cfg===m.cfg)rc=R
    w=l;z=m;r=R
   }
   const fuera=id=>!['A','B','C','E'].includes(id[0])
   const d={c,x:q.t.x,ref:u.t.ref,k:u.t.k,par:q.t.ref,k2:q.t.k,patron,r,rc,
    distinto:+(u.id[0]!==q.id[0]),externo:+(fuera(u.id)||fuera(q.id)),ambos:+(fuera(u.id)&&fuera(q.id)),
    grupo:u.t.raw,sustituto:q.t.raw,vecinos:etiqueta(w.v),otra:etiqueta(z.v)}
   if([10,22,45,53,63,64,6,7,8].includes(d.x)||r>=2)detalle.push(d)
   if(rc>=2||r>=3)mejores.push(d)
  }
 }
 for(const x of [10,22,45,53,63,64,6,7,8]){
  const D=detalle.filter(t=>t.c===c&&t.x===x)
  for(const [zona,f] of Object.entries({todos:()=>true,distintos:t=>t.distinto,externo:t=>t.externo,ambos:t=>t.ambos})){
   const L=D.filter(f)
   resumen.push({c,x,zona,centros:count,n:L.length,marcos:new Set(L.map(t=>t.patron)).size,
    uniones:L.filter(t=>t.rc>=1).length,dos:L.filter(t=>t.r>=2).length,dosUniones:L.filter(t=>t.rc>=2).length,
    max:Math.max(0,...L.map(t=>t.r)),maxConfig:Math.max(0,...L.map(t=>t.rc))})
  }
 }
}
assert(resumen.length===144)
tabla('recambioPunta',resumen)
tabla('pasajesPunta',detalle)
if(mejores.length)tabla('largosPunta',mejores)

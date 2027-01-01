'use strict'
// B990. Recuperar por índice los cuatro lemas sin etiqueta normalizada.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs'),{ed,ok}=require('./tercera003.cjs')
const extra={800:'haúa',801:'maú',802:'moea',803:'hakairia'}
const voz=w=>w.map(x=>extra[x]??glosa([x])).join(' ')
const par=(w,x,y)=>w.some((z,i)=>x===z&&y===w[i+1])
const hh=w=>par(w,117,154)||par(w,117,653)
const L=Object.fromEntries(ed.map(c=>[c,datos(c)]))
const clases={
 hatu:w=>par(w,117,154),haatu:w=>par(w,117,653),union:hh,
 inversa:w=>par(w,154,117)||par(w,653,117),atu:w=>par(w,117,22),atua:w=>/\bhoi atua\b/.test(voz(w)),
 otrosHoi:w=>w.includes(117)&&!hh(w),otrosHatu:w=>w.includes(154)&&!hh(w),
 hoki:w=>w.includes(105),huaga:w=>w.includes(225),mau:w=>w.includes(64),maU:w=>w.includes(801),rave:w=>w.includes(226)
}
const cerca=(g,j,r)=>g.filter(t=>Math.abs(t.W-j)<=r)
const marcas=t=>t.xs.filter(ok)
module.exports={L,voz,hh,par,cerca,marcas}
if(require.main===module){
const casos=[],tasas=[],rangos=[]
for(const c of ed){
 const z=L[c],lista=z.flatMap(({id,g,y})=>y.map((w,i)=>({id,g,w,j:i+1})))
 assert.equal(lista.length,4222)
 assert.equal(lista.filter(d=>hh(d.w)).length,6)
 for(const {id,j,w,g} of lista.filter(t=>t.w.includes(117)||par(t.w,154,117))){
  const u=g.filter(t=>t.xs.includes(62)),bar=ts=>ts.map(t=>t.ref+'='+t.raw+'~'+t.W).join(' ')||'-'
  casos.push({c,id,j,voz:voz(w),objetivo:+hh(w),d062:u.length?Math.min(...u.map(t=>Math.abs(t.W-j))):'-',todos062:bar(u),entorno:bar(cerca(g,j,3))})
 }
 for(const r of [0,1,2,3]){
  const B=lista.map(({id,g,w,j})=>({id,j,w,x:new Set(cerca(g,j,r).flatMap(marcas))}))
  for(const [zona,fil] of Object.entries({total:()=>true,sinCa2:t=>t.id!=='Ca2',fueraC:t=>!t.id.startsWith('C')})){
   const Z=B.filter(fil),freq=new Map()
   for(const t of Z)for(const x of t.x)freq.set(x,(freq.get(x)||0)+1)
   const hits=(a,x)=>a.filter(t=>t.x.has(x)).length
   for(const [k,test] of Object.entries(clases)){
    const a=Z.filter(t=>test(t.w))
    tasas.push({c,r,zona,k,n:a.length,con062:hits(a,62),con006:hits(a,6),con074:hits(a,74),base062:freq.get(62)||0,N:Z.length})
   }
   const H=Z.filter(t=>hh(t.w))
   const s=[...freq].map(([x,b])=>({x,b,h:hits(H,x)})).sort((u,v)=>v.h-u.h||u.b-v.b||u.x-v.x)
   for(const [i,t] of s.entries())if(i<10||[6,62,74,222,252].includes(t.x))rangos.push({c,r,zona,orden:i+1,numeros:s.length,x:t.x,aciertos:t.h,total:H.length,cobertura:t.b,W:Z.length,casos:H.filter(b=>b.x.has(t.x)).map(b=>b.id).join(' ')||'-'})
  }
 }
}
tabla('rastroHoi',casos)
tabla('tasasHoi',tasas)
tabla('candidatosHoi',rangos)
}

'use strict'
// B994. Cambio 006 ↔ 062 en el mismo hueco y con las demás partes constantes.
const {L,voz,hh}=require('./rastroHoi.cjs'),{ed}=require('./tercera003.cjs'),{tabla}=require('./base.cjs')
const G=[],A=[],P=[],Q=[]
const objetivos={mau:w=>w.includes(64),maU:w=>w.includes(801),ambos:w=>w.includes(64)||w.includes(801),rave:w=>w.includes(226),amo:w=>voz(w).split(' ').includes('amo'),rima:w=>voz(w).split(' ').includes('rima'),hoi:w=>w.includes(117),hh}
for(const c of ed){
 const lista=[]
 for(const {id,g,y} of L[c]){
  for(const t of g){
   if(t.n<2||!/^\d+[a-zA-Z]*(?:\.\d+[a-zA-Z]*)+$/.test(t.raw)||t.xs.includes(74)||t.xs.some(x=>!x||x===128||x>=999))continue
   const s=t.raw.split('.').map(z=>z.replace(/^0+(?=\d)/,''))
   const z=s.filter(v=>/^(6|62)[a-zA-Z]*$/.test(v))
   if(z.length!==1||!['6','62'].includes(z[0]))continue
   const base=s.map(x=>x===z[0]?'H':x).join('.')
   for(const r of [0,1,2]){
    const w=y.slice(Math.max(t.W-1-r,0),t.W+r)
    lista.push({c,r,id,ref:t.ref,raw:t.raw,base,x:+z[0],W:t.W,voz:w.map(voz).join(' / '),...Object.fromEntries(Object.entries(objetivos).map(([k,f])=>[k,+w.some(f)]))})
   }
  }
  const objetivo=y.flatMap((w,i)=>/\b(?:mau|maú) i te poporo\b/.test(voz(w))||i&&/\b(?:mau|maú)$/.test(voz(y[i-1]))&&/^i te poporo\b/.test(voz(w))?[i+1]:[])
  if(!objetivo.length)continue
  for(const W of objetivo){
   const b=g.filter(t=>Math.abs(t.W-W)<=2),v=y.slice(Math.max(0,W-2),W)
   P.push({c,id,W,voz:v.map(voz).join(' / '),G:b.map(t=>t.g+'='+t.raw).join(' '),...Object.fromEntries([6,62,74,32,34].map(k=>['g'+k,+b.some(t=>t.xs.includes(k))]))})
  }
  for(const t of g.filter(t=>t.xs.includes(32)||t.xs.includes(74)||t.xs.includes(62)))Q.push({c,id,ref:t.ref,raw:t.raw,W:t.W})
 }
 for(const r of [0,1,2])for(const nivel of ['corpus','pieza','linea']){
  const l=lista.filter(t=>t.r===r),m=new Map()
  for(const t of l){
   const clave=(nivel==='corpus'?'*':nivel==='pieza'?t.id[0]:t.id)+'/'+t.base
   if(!m.has(clave))m.set(clave,[])
   m.get(clave).push(t)
  }
  const b=[...m].filter(([k,v])=>new Set(v.map(t=>t.x)).size===2)
  for(const [clave,v]of b)for(const t of v)G.push({nivel,clave,...t})
  for(const x of [6,62]){
   const u=b.flatMap(([k,v])=>v.filter(t=>t.x===x))
   A.push({c,r,nivel,x,estratos:b.length,n:u.length,...Object.fromEntries(Object.keys(objetivos).map(k=>[k,u.filter(t=>t[k]).length]))})
  }
 }
}
tabla('otroPortador',G)
tabla('resumenPortador',A)
tabla('mauPoporo',P)
tabla('marcasPoporo',Q)

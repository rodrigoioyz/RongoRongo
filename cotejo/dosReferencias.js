'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// Comprobacion dirigida tras examinar las asociaciones. No se suman copias
// de la misma posicion al cambiar de ancla ni al cambiar de edicion.
function elegir(a,k){
 if(!k)return [[]]
 if(k>a.length)return []
 return elegir(a.slice(1),k-1).map(b=>[a[0],...b]).concat(elegir(a.slice(1),k))
}
function revisar(o){
 const pares=[],otros=[],faltan=[]
 for(const {id,g,filas:f} of capa(o))for(const [glifo,pal] of [[7,194],[2,47]]){
  const G=g.flatMap((a,i)=>a.includes(glifo)?[i]:[])
  const W=f.flatMap((r,i)=>r.voz.includes(pal)?[i]:[])
  if(!G.length)continue
  if(G.length!==W.length){
   if(glifo!==2)continue
   const unos=g.flatMap((a,i)=>a.join('.')==='1'&&[g[i-1],g[i+1]].some(x=>x?.includes(2))?[i]:[])
   if(!unos.length)continue
   const n=Math.min(G.length,W.length),op=[]
   for(const gs of elegir(G,n))for(const ws of elegir(W,n)){
    let dist=0,p=0
    for(const [k,z] of gs.entries()){const d=ws[k]-z;dist+=Math.abs(d-p);p=d}
    dist+=Math.abs(f.length-g.length-p)
    const resultado=unos.map(j=>{
     const v=[...new Set(gs.flatMap((z,k)=>Math.abs(j-z)===1&&f[ws[k]+j-z]?[ws[k]+j-z]:[]))]
     return {G:j+1,W:v.map(i=>f[i].W),h:v.map(i=>f[i].voz.includes(6))}
    })
    op.push({dist,resultado})
   }
   const min=Math.min(...op.map(t=>t.dist))
   faltan.push({id,g:G.length,w:W.length,n:op.length,mejor:op.filter(t=>t.dist===min)})
   continue
  }
  for(const [k,z] of G.entries())for(const lado of [-1,1]){
   const i=z+lado,j=W[k]+lado,a=g[i],r=f[j],b=f[W[k]-lado]
   if(!a||!r||[...a,...g[z]].some(v=>v===0||v===999))continue
   const t={id,G:i+1,a:a.join('.'),glifo,marca:g[z].join('.'),lado,W:r.W,voz:r.voz.join('.'),h:r.voz.includes(6),op:b?.voz.includes(6)??null}
   if(t.a==='1')pares.push(t)
   else if(glifo===2)otros.push(t)
  }
 }
 const gmap=new Map(),wmap=new Map()
 for(const t of pares){
  const a=t.id+'#'+t.G,b=t.id+'#'+t.W
  assert.equal(gmap.get(a)??b,b)
  assert.equal(wmap.get(b)??a,a)
  gmap.set(a,b);wmap.set(b,a)
 }
 const unicos=[...new Map(pares.map(t=>[t.id+'#'+t.W,t])).values()]
 function contar(v){return {n:v.length,h:v.filter(t=>t.h).length,sola:v.filter(t=>t.voz==='3.6').length,
  sinTe:v.filter(t=>t.h&&!/(^|\.)3\.6(\.|$)/.test(t.voz)).length,
  opuestos:v.filter(t=>t.op).length,nop:v.filter(t=>t.op!==null).length}}
 const nuevos=pares.filter(t=>t.glifo===2&&!pares.some(z=>z.glifo===7&&z.id===t.id&&z.G===t.G))
 const control=[...new Map(otros.map(t=>[t.id+'#'+t.W,t])).values()]
 return {pares,ambos:contar(unicos),soloDos:contar(pares.filter(t=>t.glifo===2)),nuevos:contar(nuevos),
   comparacion:contar(control),reutilizacion:control.filter(t=>wmap.has(t.id+'#'+t.W)),
   control:control.filter(t=>t.h),faltan}
}
salida('dosReferencias',{hash,datos:O.map(revisar)})

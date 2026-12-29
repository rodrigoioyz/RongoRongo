'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// Un segmento por cada ancla 007/Rei. Se distribuyen los segmentos interiores
// entre grupos consecutivos sin permitir grupos mudos en el modelo principal.
const serie=[1,11,13,15,50,101,105,164,165,110,200]
function analiza(o){
 const lineas=[],pasos=[]
 for(const {id,g,filas:f} of capa(o)){
  const G=g.flatMap((a,i)=>a.includes(7)?[i]:[])
  const W=f.flatMap((r,i)=>r.voz.includes(194)?[i]:[])
  if(G.length<2||G.length!==W.length)continue
  lineas.push({id,G:G.map(i=>i+1),W:W.map(i=>f[i].W)})
  for(let j=1;j<G.length;j++){
   const a=g.slice(G[j-1]+1,G[j]),b=f.slice(W[j-1]+1,W[j])
   const n=a.length,m=b.length,datos=[]
   const lagunas=a.flatMap((x,k)=>x.includes(0)||x.includes(999)?[G[j-1]+k+2]:[])
   const apto=n>0&&m>=n
   if(apto)for(const [k,x] of a.entries()){
    if(!x.some(i=>serie.includes(i)))continue
    // indices inclusivos, base cero. Un extremo sin vecinos absorbe los sobrantes.
    const iz=k===0?[0]:Array.from({length:m-n+1},(_,j)=>k+j)
    const de=k===n-1?[m-1]:Array.from({length:m-n+1},(_,j)=>k+j)
    const repartos=[]
    for(const u of iz)for(const v of de)if(v>=u)repartos.push(b.slice(u,v+1))
    assert.ok(repartos.length)
    const resumen=fun=>{
     const h=repartos.filter(t=>t.some(r=>fun(r.voz))).length
     return !h?'ninguno':h===repartos.length?'todos':'algunos'
    }
    datos.push({G:G[j-1]+k+2,a:x.join('.'),h:resumen(v=>v.includes(6)),
     exacta:resumen(v=>v.join('.')==='3.6'),
     posibles:b.filter(r=>repartos.some(t=>t.includes(r))).map(r=>r.W),
     fijos:b.filter(r=>repartos.every(t=>t.includes(r))).map(r=>r.W)})
   }
   pasos.push({id,entre:[G[j-1]+1,G[j]+1],n,m,apto,lagunas,datos,
    vocales:datos.length?b.filter(r=>r.voz.includes(6)).map(r=>[r.W,r.voz.join('.')]):[]})
  }
 }
 return {lineas,pasos}
}
const datos=O.map(analiza)
function vecinos(o){
 return capa(o).flatMap(({id,g,filas:f})=>g.flatMap((a,j)=>{
  if(!(a.includes(191)&&a.includes(48)))return []
  const prev=g.slice(0,j).findLastIndex(x=>x.includes(7)),sig=g.findIndex((x,i)=>i>j&&x.includes(7))
  const vocal=f.filter(t=>t.voz.includes(194))
  const k=g.slice(0,prev).filter(x=>x.includes(7)).length
  if(prev<0||sig<0||!vocal[k+1])return [{id,G:j+1}]
  const desde=vocal[k],hasta=vocal[k+1]
  return [{id,G:j+1,contexto:g.slice(prev,sig+1).map(t=>t.join('.')),voz:f.slice(desde.lectura-1,hasta.lectura).map(t=>[t.W,t.voz.join('.')])}]
 }))
}
const {leer}=require('./base.js')
const externos=Object.values(JSON.parse(leer('tablets.json'))).flatMap(Object.entries).flatMap(([id,s])=>{
 const v=s.replace(/\*$/,'').split('-')
 return v.flatMap((a,i)=>/^191[a-zA-Z]*[.:]0*48[a-zA-Z]*$/.test(a)?[{id,G:i+1,contexto:v.slice(Math.max(0,i-2),i+4)}]:[])
})
salida('reiHenua',{hash,serie,datos,vecinos:O.map(vecinos),externos})

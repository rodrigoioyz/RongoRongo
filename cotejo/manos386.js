'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B511. Los extremos se localizan sin consultar peces, aves o numerales.
const eq=(a,s)=>a?.join('.')===s
function medir(o){
 const L=capa(o),ventanas=[],lineas=[]
 for(const {id,g,filas:f} of L){
  const a=g.flatMap((q,i)=>(q.length?q:[0]).map(x=>({x,G:i+1})))
  const gl=[],vl=[]
  for(const [i,t] of a.entries())if(t.x===1&&a[i+1]?.x===214)gl.push(i)
  for(const [j,t] of f.entries())if(t.voz.includes(6)&&eq(f[j+1]?.voz.slice(-3),'70.2.35'))vl.push(j)
  if(gl.length||vl.length)lineas.push({id,gl:gl.map(i=>a[i].G),vl:vl.map(j=>f[j].W)})
  for(const i of gl)for(const h of gl.filter(x=>x>i))
  for(const j of vl)for(const k of vl.filter(x=>x>j)){
   const interior=a.slice(i+2,h),oral=f.slice(j+2,k),particiones=[]
   function construir(resto,partes){
    if(partes.length===oral.length-1){
     const bloques=partes.concat([resto]).map(q=>q.map(t=>t.x))
     if(!resto.length)return
     const centro=bloques[1]
     particiones.push({bloques,longitudes:bloques.map(b=>b.length),
      contiene:centro.includes(408),solo:eq(centro,'408'),
      homogeneos:bloques.every(b=>new Set(b).size===1),
      comprimir:bloques.every((b,u)=>new Set(b).size===1&&(!u||bloques[u-1].at(-1)!==b[0]))})
     return
    }
    for(let c=1;c<resto.length;c++)construir(resto.slice(c),[...partes,resto.slice(0,c)])
   }
   if(oral.length)construir(interior,[])
   ventanas.push({id,limites:[a[i],a[i+1],a[h],a[h+1]],interior,oral,particiones})
  }
 }
 const sinParte=[]
 for(const quitar of ['ninguna','001','214','henua','rima','ambasManos']){
  const gl=[],vl=[],juntas=[]
  for(const {id,g,filas:f} of L){
   const a=g.flatMap(q=>q.length?q:[0])
   const manos=a.filter((x,i)=>quitar==='001'?x===214:
     ['214','ambasManos'].includes(quitar)?x===1:x===1&&a[i+1]===214).length
   const voz=f.filter((t,i)=>quitar==='henua'?eq(t.voz.slice(-3),'70.2.35'):
    ['rima','ambasManos'].includes(quitar)?t.voz.includes(6):
    t.voz.includes(6)&&eq(f[i+1]?.voz.slice(-3),'70.2.35')).length
   if(manos>=2)gl.push(id)
   if(voz>=2)vl.push(id)
   if(manos>=2&&voz>=2)juntas.push(id)
  }
  sinParte.push({quitar,gl,vl,juntas})
 }
 return {lineas,ventanas,sinParte,ave:L.flatMap(({id,g})=>g.flatMap((q,i)=>q.includes(408)?[[id,i+1]]:[]))}
}
salida('manos386',{hash,datos:O.map(medir)})

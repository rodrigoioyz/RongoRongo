'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B466. Partir de la expresion completa, no de las barras. Distancia a la referencia mas proxima.
const ref=[[7,194],[280,200],[67,157],[2,47],[600,40],[700,169]]
const ampliada=[...ref,[5,[66,189]],[6,70],[8,174],[9,4],[22,[77,176]],[53,227],[60,209],[63,87],[70,111],[80,184],[670,109],[739,168],[755,108],[770,180]]
function estudiar(o,refs){
 const l=capa(o),objetivos=[],otras=[]
 for(const {id,g,filas:f} of l){
  const marcas=refs.flatMap(([x,y])=>{
   const G=g.flatMap((a,j)=>a.includes(x)?[j+1]:[]),W=f.filter(t=>[y].flat().some(k=>t.voz.includes(k))).map(t=>t.W)
   if(G.length!==W.length)return []
   return G.map((k,j)=>({x,y,G:k,W:W[j]}))
  })
  for(const r of f){
   const literal=r.voz.join('.')==='9.3.6'
   const men=r.voz.some((x,j,v)=>x===6&&v[j-1]===3&&v[j-2]===9)
   if(!id.startsWith('A')&&!men)continue
   const dist=Math.min(...marcas.map(t=>Math.abs(t.W-r.W)))
   const cercanas=marcas.filter(t=>Math.abs(t.W-r.W)===dist)
   const cand=cercanas.map(t=>({...t,puesto:t.G+r.W-t.W,grupo:g[t.G+r.W-t.W-1]??null}))
   const u=cand[0]?.grupo
   const valido=Boolean(u)&&cand.every(t=>t.puesto===cand[0].puesto)&&!u.includes(0)&&!u.includes(999)
   const e={id,W:r.W,voz:r.voz,dist:isFinite(dist)?dist:null,cand,valido,lisa:valido&&u.join('.')==='1',barra:valido&&[1,11].includes(u[0])}
   if(men)objetivos.push({...e,literal})
   if(id.startsWith('A')&&id!=='Aa5'&&valido&&dist>0&&dist<=4)otras.push({...e,literal})
  }
 }
 const resumen=[1,2,3,4].map(d=>{
  const cuentas=a=>[a.length,a.filter(x=>x.lisa).length,a.filter(x=>x.barra).length]
  const a=otras.filter(t=>t.dist<=d)
  return {d,exacta:cuentas(a.filter(t=>t.literal)),otra6:cuentas(a.filter(t=>!t.literal&&t.voz.includes(6))),sin6:cuentas(a.filter(t=>!t.voz.includes(6)))}
 })
 return {objetivos,resumen}
}
function niu(o){
 const casos=capa(o).filter(t=>!['Ab4','Aa5'].includes(t.id)).map(({id,g,filas:f})=>{
  const G=g.flatMap((u,k)=>u.includes(67)?[k+1]:[]),W=f.filter(t=>t.voz.includes(157)).map(t=>t.W)
  return {id,G,W}
 }).filter(t=>t.G.length||t.W.length)
 return {con67:casos.filter(t=>t.G.length).length,con157:casos.filter(t=>t.W.length).length,
  ambos:casos.filter(t=>t.G.length&&t.W.length).length,casos}
}
salida('fraseCierre',{hash,ref,ampliada,niu:O.map(niu),datos:O.map(o=>estudiar(o,ref)),control:O.map(o=>estudiar(o,ampliada)),sin67:O.map(o=>estudiar(o,ampliada.filter(t=>t[0]!==67)))})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B572. Buscar el rótulo exacto en toda la línea. Se conservan letras y signos de duda.
// Se usan las líneas por sus nombres de inventario, sin proyectar G entre órdenes de lectura.
const {leer}=require('./base.js')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const objetivos=['574s.3','524afs','530.70','520f','562','566s','570.84','522f','526y']
const L=capa(O[0])
assert.deepEqual(L.map(t=>t.id),capa(O[1]).map(t=>t.id))
const rotulos=objetivos.map(rotulo=>{
 const sitios=L.flatMap(({id,filas:f})=>{
  assert.ok(T[id])
  const posiciones=T[id].replace(/\*$/,'').split('-').flatMap((s,i)=>s.replace(/(^|[.:;' ])0+(?=\d)/g,'$1')===rotulo?[i+1]:[])
  const W=f.filter(t=>t.voz.includes(196)).map(t=>t.W)
  return posiciones.length?[{id,posiciones,W}]:[]
 })
 return {rotulo,sitios,n:sitios.reduce((s,t)=>s+t.posiciones.length,0),
  sinPuo:sitios.filter(t=>!t.W.length).reduce((s,t)=>s+t.posiciones.length,0)}
})
const triples=O.map(o=>capa(o).flatMap(({id,g,filas:f})=>{
 const gs=g.flatMap((s,i)=>s.length===1&&s[0]===522?[i+1]:[])
 const ws=f.filter(t=>t.voz.includes(48))
 if(gs.length<2||gs.length!==ws.length)return []
 return [{id,gs,ws:ws.map(t=>[t.W,t.voz]),igual:gs.every((G,j)=>G===ws[j].W),
  conPuo:ws.filter(t=>t.voz.includes(196)).map(t=>t.W)}]
}))
salida('rotulosPuo',{hash,rotulos,triples})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B530. No pedir el valor ni la presencia de una mano en la seleccion.
function medir(m){
 const sitios=[],dobles=[],salientes=[]
 for(const [id,g] of m){
  const a=g.flatMap((s,i)=>(s.length?s:[0]).map((x,j)=>({x,G:i+1,K:j+1})))
  for(const [i,t] of a.entries()){
   if(t.x!==73)continue
   if(a[i-1]?.x===700)salientes.push({id,G:t.G,siguiente:a[i+1]?.x})
   const vecinos=a.slice(i+1,i+5)
   if(!vecinos.some((q,j)=>q.x===590&&vecinos[j+1]?.x===52))continue
   sitios.push({id,G:t.G,K:t.K,anterior:a[i-1]?.x,grupos:g.slice(t.G-1,t.G+2)})
  }
 }
 for(const [i,s] of sitios.entries())for(const t of sitios.slice(i+1))if(s.id===t.id)dobles.push([s,t])
 return {sitios,dobles,salientes}
}
// Dos tripletas de la edicion de Lastilla et al., p. 509, en los lugares de Da4.
// 's' del grupo central de la segunda es sufijo grafico. No rellenar las matrices.
const edicion=[{G:8,mano:64,centro:[52,590,52],fin:206,opcional:6},
 {G:12,mano:6,centro:[590,52],fin:204,opcional:null}]
const opciones=[]
for(const a of [6,64])for(const b of [6,64])for(const c of [204,206])for(const d of [204,206]){
 const igualMano=a===b,igualPersona=c===d
 opciones.push({a,b,c,d,igualMano,igualPersona,
  mismaCantidadDeCadaTipoEnLosDosTramos:(+(a===64))+(c===204)===(+(b===64))+(d===204),
  edicion:a===edicion[0].mano&&b===edicion[1].mano&&c===edicion[0].fin&&d===edicion[1].fin})
}
salida('da4Gesto',{hash,datos:M.map(medir),edicion,opciones})

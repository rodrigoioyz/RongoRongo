'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B535. Catalogo de Barthel p.270. A.5 y A.6 simples sin dudas ni letras
// + los dos componentes 006 y 064. No se infiere por la ultima cifra.
const haciaFuera=[170,171,172,180,183,206,226,236,246,266,276,286,296,306,326,346,366,376,386,396,406,446,456,476,507,526,528,536,566,576,586,596,606,626,726,736,746]
const horquilla=[175,204,224,244,274,284,294,304,324,344,374,384,404,464,504,514,524,529,547,574,604,624,694,734]
function medir(o){
 const L=capa(o)
 function control(base,extra){
  const formas=extra?[...base,extra]:base,filas=[]
  for(const {id,g,filas:f} of L){
   const marcas=g.flatMap((s,i)=>s.some(n=>formas.includes(n))?[{G:i+1,s}]:[])
   const voces=f.flatMap((t,j)=>{
    if(!t.voz.includes(28))return []
    const centro=Math.floor((j+.5)*g.length/f.length)+1
    const d=marcas.length?Math.min(...marcas.map(p=>Math.abs(p.G-centro))):null
    return [{W:t.W,centro,d,rima:('.'+t.voz.join('.')+'.').includes('.28.70.27.')}]
   })
   if(voces.some(t=>t.rima))filas.push({id,marcas,voces})
  }
  const reserva=filas.filter(t=>!['Er5','Aa8'].includes(t.id))
  const pruebas=[0,1,2,3,4].map(k=>{
   const r=reserva.map(({id,voces})=>{
    const cerca=v=>v.d!==null&&v.d<=k
    return {id,acierto:cerca(voces.find(t=>t.rima)),conPersona:voces.length,cerca:voces.filter(cerca).length}
   })
   return {k,r,n:r.filter(t=>t.acierto).length,media:r.reduce((s,t)=>s+t.cerca/t.conPersona,0)}
  })
  return {filas,pruebas}
 }
 return {a5:control(haciaFuera,6),sin6:control(haciaFuera,null),a6:control(horquilla,64)}
}
salida('rimaGesto',{hash,haciaFuera,horquilla,datos:O.map(medir)})

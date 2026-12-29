'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B558. No se deducen pares por aritmética fuera del inventario fijado.
const una=[200,220,240,270,280,290,300,320,340,370,380,400,520,570]
const dos=[210,250,310,350]
function contar(lineas,b){
 const puntos=[4,6].map(h=>lineas.flatMap(([id,g])=>g.flatMap((grupo,i)=>
  grupo.flatMap((x,j)=>x===b+h?[{id,G:i+1,K:j+1}]:[]))))
 const ambos=f=>[...new Set(puntos[0].map(f))].filter(x=>puntos[1].some(p=>f(p)===x)).sort()
 return {n:puntos.map(a=>a.length),objetos:ambos(p=>p.id[0]),lineas:ambos(p=>p.id),puntos}
}
const datos=M.map((m,k)=>{
 const textos=capa(O[k]).map(({id,g})=>[id,g])
 return [...una,...dos,500].map(b=>({b,clase:b===500?'ambigua':una.includes(b)?'una':'dos',
  total:contar(m,b),voz:contar(textos,b)}))
})
salida('coberturaCuerpos',{hash,una,dos,datos})

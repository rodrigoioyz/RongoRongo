'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),{salida}=require('./base.js')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

// B551. Calco de Barthel I. Coordenadas desde cero en la imagen de 2835 x 617.
// I, G, código, x cabeza, x vecino a la altura de la mano, y cabeza, y base,
// y superior de la mano, x más distal de la mano, lado en el dibujo.
const puntos=[
 [2,48,384,983,1009,56,81,57,998,'D'],
 [2,61,386,1285,1303,55,82,56,1300,'D'],
 [2,83,384,1765,1787,55,83,56,1781,'D'],
 [2,100,384,2127,2148,57,82,57,2141,'D'],
 [4,55,384,1155,1177,143,171,144,1171,'D'],
 [4,86,386,1857,1879,144,170,144,1873,'D'],
 [14,3,386,63,89,583,611,584,80,'D'],
 [14,14,386,309,330,583,610,583,327,'D'],
 [14,19,386,409,433,582,610,582,429,'D'],
 [14,44,384,997,1016,584,609,584,1013,'D']
]
const seleccion=M[0].filter(([id,g])=>id.startsWith('Ia')&&[384,386].every(c=>g.some(t=>t.includes(c))))
const casos=seleccion.flatMap(([id,g])=>g.flatMap((grupo,i)=>grupo.filter(c=>[384,386].includes(c))
 .map(c=>[Number(id.slice(2)),i+1,c])))
assert.deepEqual(casos.sort((a,b)=>a[0]-b[0]),puntos.map(p=>p.slice(0,3)))
const medidas=puntos.map(([I,G,c,x,v,y,b,s,t,lado])=>{
 const g=seleccion.find(([id])=>Number(id.slice(2))===I)[1]
 const D=v-x,H=b-y
 assert.ok(v>t&&t>x&&H>2&&b>s&&lado==='D')
 return {I,G,c,grupo:g[G-1],siguiente:g[G],x,v,y,b,s,t,lado,D,H,razon:D/H,
  unPixel:[(D-2)/(H+2),(D+2)/(H-2)],desnivel:s-y,alcance:t-x,separacion:v-t}
})
const media=(ps,k)=>ps.reduce((a,b)=>a+b[k],0)/ps.length
function contrastes(ps){
 return [...new Set(ps.map(p=>p.I))].map(I=>{
  const [a,b]=[384,386].map(c=>ps.filter(p=>p.I===I&&p.c===c))
  assert.ok(a.length*b.length)
  const pares=a.flatMap(m=>b.map(n=>{
   const r=[m.unPixel[0]-n.unPixel[1],m.unPixel[1]-n.unPixel[0]]
   return {G:[m.G,n.G],delta:m.razon-n.razon,extremos:r,
    orden:r[0]>0?'384 mayor':r[1]<0?'384 menor':'indeterminado'}
  }))
  return {I,medias:[media(a,'razon'),media(b,'razon')],distancias:[media(a,'D'),media(b,'D')],pares}
 })
}
const completos=contrastes(medidas)
const simples=contrastes(medidas.filter(p=>p.grupo.length===1))
salida('mismaLineaI',{hash,sha256Calco:'e5d118765309d84c2b35b69d0cc93fa35bc8ce88b41770db6199ce2968d9c90a',
 medidas,completos,simples})

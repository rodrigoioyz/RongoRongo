// B361. node baston/espaciosPQ.js [--verificar] [--entrada]
// --entrada lee la extracción JSON de espaciosPQ.ps1 por la entrada estándar.
'use strict'
const assert = require('node:assert/strict')
const {createHash} = require('node:crypto')
const registro = require('./espaciosPQ.json')
if (process.argv.includes('--entrada')) {
  const s = require('node:fs').readFileSync(0, 'utf8').replace(/^\uFEFF/, '')
  assert.deepEqual(JSON.parse(s), registro)
}
const {calcos} = registro
const huellas = [
  ['Pr5', [1000,262], [423,584], [96,117],
   'b55050278a3e221afe0ff1a22c091b292ec44bec29e14dd7d0c3a4a0aeadb020',
   '01eff26f7137dcb9e2d171495b040c32b552def9c33135b9718f36042e593079'],
  ['Qr5', [1000,301], [710,884], [138,165],
   '928ebd5218acde7e8ea0a7ff3dac08093e086601a40e06dd7d600e0bbd107701',
   'a8b7f5600a9531be63a36288c7a52363dbeb95e3c4a7c6dcb76774e277c4513e']
]
assert.equal(calcos.length, 2)
calcos.forEach(({id,dimensiones,x,y,sha256,minR},i) => {
  assert.equal(minR.length, x[1]-x[0]+1)
  assert.ok(minR.every(r => Number.isInteger(r) && r>=0 && r<=255))
  const firma = createHash('sha256').update(Buffer.from(minR)).digest('hex')
  assert.deepEqual([id,dimensiones,x,y,sha256,firma], huellas[i])
})

// Identificación manual sobre los calcos. Cada cuaterna de límites define
// tres intervalos [inicio, fin) contiguos. Se ignoran blancos internos.
const trios = [
  [0,36,'386:8','110','15', [423,437,446,453]],
  [0,40,'81.61','27','15',  [460,477,487,494]],
  [0,44,'81.61','13','15',  [500,516,526,533]],
  [0,48,'8.61','200','15',  [541,561,577,585]],
  [1,43,'551d','110a','15a',[710,734,747,758]],
  [1,47,'551d','13','15b',  [769,789,805,817]],
  [1,51,'551d','200','15',  [829,853,874,885]]
]
function medir(t,[i,g,anterior,centro,siguiente,cortes]){
  const {id,x:[base,fin],minR} = calcos[i]
  function rango(a,b){
    assert.ok(base<=a && a<b && b<=fin+1)
    const ocupadas=[]
    for (let k=a; k<b; k++) if (minR[k-base]<t) ocupadas.push(k)
    assert.ok(ocupadas.length>0)
    return [ocupadas[0],ocupadas.at(-1)]
  }
  const [a,b,c] = [0,1,2].map(j=>rango(cortes[j],cortes[j+1]))
  return {id,g,t,anterior,centro,siguiente,
          tinta:[a,b,c].map(v=>v.join('–')).join(' / '),
          izq:b[0]-a[1]-1,der:c[0]-b[1]-1}
}
const umbrales=[100,140,180]
const datos=trios.map(trio=>umbrales.map(t=>medir(t,trio)))
if (process.argv.includes('--verificar')){
  assert.deepEqual(datos.map(fila=>fila.map(r=>[r.izq,r.der])), [
    [[3,4],[3,3],[3,3]], [[3,2],[3,2],[3,2]],
    [[3,4],[3,4],[3,3]], [[3,3],[2,3],[2,3]],
    [[3,4],[3,4],[2,4]], [[1,5],[1,5],[0,5]], [[5,4],[4,4],[3,4]]
  ])
  assert.deepEqual(datos.filter(f=>f[0].centro==='13').map(f=>f[1].tinta),
    ['501–513 / 517–522 / 527–531','771–787 / 789–801 / 807–814'])
  console.log('OK espaciosPQ · 2 perfiles, 7 tríos, 3 umbrales')
} else console.table(datos.flat())

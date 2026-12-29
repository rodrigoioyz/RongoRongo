// B219 · node baston/calcoSerie.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const calcular=require('./siluetasEv7.js')
const datos=require('./medidasCalcoEv7.json')
assert.equal(datos.huella,'e14ef74bc649d499cde41e8c0404bbf0a1470570989586377feeaf24b9319820')
const r=calcular(datos),f=calcular(require('./medidasEv7.json'))
function normalizar(a){
 const u=a.reduce((s,x)=>s+x,0)/a.length
 const s=Math.sqrt(a.reduce((s,x)=>s+(x-u)**2,0))
 return a.map(x=>(x-u)/s)
}
const x=normalizar(r.rejillas[0].pares.map(x=>x.s))
const y=normalizar(f.rejillas[0].pares.map(x=>x.s))
const correlacionPares=x.reduce((c,v,i)=>c+v*y[i],0)
salida('calcoSerie',{...r,correlacionPares})

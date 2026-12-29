'use strict'
// B525–542. Solo las comparaciones nuevas con salida JSON.
// B540 y B541 comparten un programa. El programa B528 requiere tablets.json.
const {execFileSync}=require('node:child_process')
const {join,resolve}=require('node:path')
const programas=[
  "piezaGesto",
  "reservaGesto",
  "dudaGesto",
  "bastonGesto",
  "da4Gesto",
  "br4Gesto",
  "limitesGesto",
  "kioreGesto",
  "keitiGesto",
  "rimaGesto",
  "verbosGesto",
  "vueloGesto",
  "tresGesto",
  "vecindadGesto",
  "pahuGesto"
]
const dir=process.argv[2] && !process.argv[2].startsWith('--') ? resolve(process.argv[2]) : null
let contados=0
for(const nombre of programas){
  const externo=nombre==='dudaGesto'
  if(externo&&!dir){
    console.log('Omitido B528. Indicar la carpeta con tablets.json para incluirlo.')
    continue
  }
  const args=externo?[dir]:[]
  execFileSync(process.execPath,[join(__dirname,nombre+'.js'),...args,'--verificar'],{stdio:'inherit'})
  contados++
}
console.log('Cálculos comprobados',contados,'de',programas.length)

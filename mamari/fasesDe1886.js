// R258. Sensibilidad al límite del día. node mamari/fasesDe1886.js [--verificar]
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>JSON.parse(fs.readFileSync(path.join(__dirname,p+'.json'),'utf8'))
// Espenak, NASA. Cada fila empieza en un plenilunio de 1886.
// Fechas y horas UT de llena, cuarto menguante y siguiente nueva.
const tiempo=[
 ["01-20T07:45","01-27T01:31","02-04T03:15"],
 ["02-18T18:15","02-25T17:12","03-05T22:04"],
 ["03-20T04:37","03-27T10:44","04-04T14:31"],
 ["04-18T14:59","04-26T05:16","05-04T03:43"],
 ["05-18T01:47","05-25T23:36","06-02T13:55"],
 ["06-16T13:39","06-24T16:35","07-01T22:07"],
 ["07-16T03:09","07-24T07:21","07-31T05:26"],
 ["08-14T18:24","08-22T19:42","08-29T12:54"],
 ["09-13T10:50","09-21T05:56","09-27T21:19"],
 ["10-13T03:24","10-20T14:41","10-27T07:16"],
 ["11-11T19:07","11-18T22:41","11-25T19:19"],
 ["12-11T09:30","12-18T06:39","12-25T09:55"]
]
const {segundosOeste,fases}=leer('fechas1886')
assert.deepEqual(tiempo.at(-1),fases.slice(1).map(x=>x.ut.slice(5)))
const {V,VI,listas}=leer('desdeMotohi')
const distanciaMutu=listas[0].desdeMotohi[5]
const {intervalo}=leer('posicionesNoches')
const dia=86400000
const porHora=[0,12,18].map(h=>{
 const casos=tiempo.map(([llena,cuarto,nueva])=>{
  const turnos=[llena,cuarto,nueva].map(t=>Math.floor(
    (Date.parse('1886-'+t+':00Z')-segundosOeste*1000-h*3600000)/dia))
  const [l,q,n]=turnos
  const mutu=n-l-intervalo
  return {llena,cuarto,nueva,aCuarto:q-l,aNueva:n-l,mutu,
   arcoSinNoche:mutu-V-VI,arcoConNoche:mutu-V-VI-1}
 })
 const frec=k=>casos.reduce((m,r)=>({...m,[r[k]]:(m[r[k]]||0)+1}),{})
 return {horaSolarMedia:h,casos,aNueva:frec('aNueva'),aCuarto:frec('aCuarto'),
  intervalosCompatibles:casos.filter(x=>x.mutu===distanciaMutu).length,
  ademasMatuaEnSiete:casos.filter(x=>x.mutu===distanciaMutu&&x.aCuarto===7).length}
})
const salida={segundosOeste,intervalo,distanciaMutu,porHora}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,leer('fasesDe1886'))
 console.log('R258 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')

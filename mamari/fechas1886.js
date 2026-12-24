// R248–R249. Comparación de fechas históricas, sin glifos ni recitación.
// Las cuatro fechas de fase son UT, no horas civiles de Chile.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const publicado=dia=>Date.UTC(1886,11,dia)
const fecha=ms=>new Date(ms).toISOString().slice(0,10)
const dia=86400000
const intervalo=(a,b)=>(publicado(b)-publicado(a))/dia
const nombres={18:'Orongo',19:'Orongo taane',20:'Mauri nui',21:'Marui Kero',22:'Omutu',23:'Tueo',24:'Oata',25:'Oari',26:'Kokore tahi'}
const llegada=18,novilunio=25
const etiquetas=Object.entries(nombres).map(([d,nombre])=>({
 nombre,fecha:fecha(publicado(+d)),hastaOari:intervalo(+d,novilunio),desdeLlegada:intervalo(llegada,+d)
}))
// 4 minutos de tiempo por grado de longitud. Cooke, p. 691.
const oeste=109*240+26*4
const fases=[
 ['cuarto creciente',3,'Maharu',3,14,25],
 ['luna llena',10,'Omotohi',11,9,30],
 ['cuarto menguante',18,'Orongo',18,6,39],
 ['luna nueva',25,'Oari',25,9,55]
].map(([fase,d,nombre,u,h,m])=>{
 const ut=Date.UTC(1886,11,u,h,m),local=ut-oeste*1000
 const diaLocal=Math.floor(local/dia)*dia
 return {fase,nombre,fechaTabla:fecha(publicado(d)),ut:new Date(ut).toISOString().slice(0,16),
  solarMediaAprox:new Date(local).toISOString().slice(0,16),
  diferenciaEnFechas:(publicado(d)-diaLocal)/dia}
})
const salida={llegada:fecha(publicado(llegada)),etiquetas,segundosOeste:oeste,fases,
 separacion:intervalo(20,22),hastaOariDesdeMauri:intervalo(20,25),hastaOariDesdeOmutu:intervalo(22,25)}
assert.deepEqual(fases.map(x=>x.diferenciaEnFechas),[0,-1,1,0])
assert.deepEqual([salida.separacion,salida.hastaOariDesdeMauri,salida.hastaOariDesdeOmutu],[2,5,3])
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'fechas1886.json'),'utf8')))
 console.log('R248–R249 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')

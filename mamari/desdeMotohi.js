// R254–R255. node mamari/desdeMotohi.js [--verificar]
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
const csv=leer('journal.pone.0353287.s002.csv')
assert.equal(huella(csv),'14088bf2458d180a4bda1b8f8e0a6dd671745c5627bfeee7feac1cf98a9a8b3b')
const archivo=p=>JSON.parse(leer(p+'.json'))
const {modelos}=archivo('posicionesNoches')
const {bloques}=archivo('tramos600').D2
const grupos=nombre=>bloques.find(x=>x.nombre===nombre).medio
assert.deepEqual(grupos('IV').at(-1),[152])
const V=grupos('V').length,VI=grupos('VI').length
const VII=grupos('VII').filter(g=>g.includes(40)).length
assert.deepEqual([V,VI,VII],[5,3,5])
const [cab,...filas]=csv.trimEnd().split('\n').map(x=>x.split(','))
const nombres=['matofi','roŋo','roŋo#taane','mauri#nui5','mauri#kero','mutu','tireo/tireo']
const listas=['RPN1','RPN2','RPN3'].map(id=>{
 const col=cab.indexOf(id)
 const a=filas.map(x=>x[col])
 while(a.length&&!a.at(-1))a.pop()
 assert.ok(a.length&&!a.includes(''))
 assert.ok(nombres.every(n=>a.filter(x=>x===n).length===1))
 const puestos=nombres.map(n=>a.indexOf(n)+1)
 const desdeMotohi=puestos.map(x=>(x-puestos[0]+a.length)%a.length)
 return {id,n:a.length,puestos,desdeMotohi}
})
const dist=listas[0].desdeMotohi
for(const lista of listas)assert.deepEqual(lista.desdeMotohi,dist)
const fuente=archivo('fechas1886')
const fechaOrigen=fuente.fases.find(x=>x.nombre==='Omotohi').fechaTabla
const thomson=fuente.etiquetas.map(x=>[x.nombre,(Date.parse(x.fecha)-Date.parse(fechaOrigen))/86400000])
assert.deepEqual(thomson.slice(0,6).map(x=>x[1]),dist.slice(1))
const ensayos=[]
for(const {k,s,b,mauri,mutu,primeraNoche} of modelos.filter(x=>x.k===1)){
 for(const vi of [VI,VI-1]){
  const antes=V+vi
  const posiciones=[antes+b+mauri,antes+b+mutu]
  const errores=posiciones.map((v,i)=>v-dist[3+i*2])
  assert.deepEqual(errores,[vi-VI+s,vi-VI+s])
  const final=antes+b+VII
  const despues=thomson.find(x=>x[0]==='Oari')[1]-final
  const costo=listas.map(({id,n,puestos})=>({id,
   hastaFilaFinal:n-puestos[0]-final,finVII:(puestos[0]+final-1)%n+1}))
  ensayos.push({s,b,primeraNoche,vi,mauri,mutu,posiciones,errores,final,despues,costo})
 }
}
// R255. La tabla 3 de Horley coloca el plenilunio en 15, el último
// creciente de VII en 28, y deja dos noches, 29–30. No es una medición.
const H={llena:15,finVII:28,posteriores:2}
const desglose=ensayos.filter(x=>x.s===1).map(({b,vi,final})=>{
 const fin=H.llena+final
 return {b,vi,fin,conDosPosteriores:fin+H.posteriores,
  posterioresParaTreinta:30-fin,cambioFrenteA:fin-H.finVII}
})
assert.equal(ensayos.filter(x=>x.errores.every(z=>z===0)).length,4)
const salida={nombres,listas,fechaOrigen,thomson,V,VI,VII,ensayos,H,desglose}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,archivo('desdeMotohi'))
 console.log('R254–R255 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')

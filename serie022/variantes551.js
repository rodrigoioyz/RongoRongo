'use strict'
// R209. Las letras se transcribieron manualmente de las láminas digitales
// PHQ03, PHQ05 y Aa01. Ni la forma ni las letras se deducen de D1 o D2.
const assert=require('node:assert/strict')
const {datos}=require('./graficos.js')
const fs=require('node:fs'),path=require('node:path')
const s=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(s.match(/[\w+/=]{500,}/)[0],'base64')))
// Orden de los 551 en cada renglón, con el código siguiente como control.
// En el primer caso de Hr5 los dos componentes finales cambian de orden.
const catalogo={
 Pr3:[['551b',3],['551',3]],Hr3:[['551a',3],['551b',3]],Qr3:[['551es',3],['551a',3]],
 Hr5:[['551c',[141,59]],['551d',110]],Hr6:[['551d',200]],
 Qr5:[['551d',110],['551d',13],['551d',200]],Aa1:[['551',61],['551',22]]
}
// Marca completa a la izquierda y extremo derecho, sin interpolar vacíos.
// PHQ05 señala con asterisco el final de Hr5, antes de Hr6.
const bordes={
 P:[['015a','022f','110'],['015','022f','027'],['015','022cf','013'],['015','022cf','200']],
 H:[['015a','022bfy','141h:059x'],['015b','022cf','110y'],['015b','022cf*','200']],
 Q:[['015a','022cf','110a'],['015a','022cf','013'],['015b','022cf','200']]
}
const rotulo=n=>String(n).padStart(3,'0')
function calcular(d){
 const r=datos[d],casos=[]
 for(const [linea,grupos] of M[d]){
  const clave=d?linea.replace(/^([PHQ])a/,'$1r'):linea
  const v=grupos.flatMap((g,i)=>g.map((n,k)=>({n,ref:linea+' G'+(i+1)+'.'+(k+1)})))
  let j=0
  for(const [i,x] of v.entries())if(x.n===551){
   assert(catalogo[clave]?.[j],x.ref)
   const [variante,esperado]=catalogo[clave][j++]
   const despues=v.slice(i+1,i+(Array.isArray(esperado)?3:2)).map(y=>y.n)
   assert.deepEqual(despues,Array.isArray(esperado)?(d?[...esperado].reverse():esperado):[esperado],x.ref)
   casos.push({ref:x.ref,variante,despues})
  }
  assert.equal(j,catalogo[clave]?.length??0,clave)
 }
 assert.deepEqual(casos.map(x=>x.ref).sort(),[...r.casos['551']].sort())
 const filas=Object.entries(bordes).flatMap(([tablilla,lista])=>lista.map(([prefijo,marca,fin],i)=>{
  const {desde,componentes:c}=r[tablilla].entre[i]
  const ultimos=fin.split(':').map(x=>Number(x.slice(0,3)))
  if(d&&ultimos.length===2)ultimos.reverse()
  assert.deepEqual(c.slice(-ultimos.length),ultimos,desde)
  const centro=c.slice(0,-ultimos.length)
  const variante=casos.find(x=>x.ref===desde)?.variante
  if(tablilla!=='P'){assert.deepEqual(centro,[551]);assert(variante)}
  return {tablilla,desde,prefijo,marca,centro,variante,fin,ancla:ultimos.length===1?rotulo(ultimos[0]):fin}
 }))
 // Primero se buscan las terminaciones comunes. Solo después se miran las letras.
 const comparacion=filas.filter(f=>f.tablilla==='P').map(p=>{
  const otras=filas.filter(f=>f.tablilla!=='P'&&f.ancla===p.ancla)
  const mismas=otras.filter(f=>f.marca===p.marca&&f.fin===p.fin&&!f.marca.includes('*'))
  return {ancla:p.ancla,P:p.centro,con061:p.centro.includes(61),
   paralelos:otras.map(x=>x.tablilla),bordesIgualesSinAsterisco:mismas.map(x=>x.tablilla),
   tambienPrefijo:mismas.filter(x=>x.prefijo===p.prefijo).map(x=>x.tablilla)}
 })
 return {edicion:r.edicion,casos,filas,comparacion}
}
function comprobar(){
 for(const d of [0,1]){
  const {casos,filas,comparacion}=calcular(d)
  assert.equal(casos.length,14)
  const varianteD=casos.filter(x=>x.variante==='551d')
  assert.equal(varianteD.length,5)
  assert.deepEqual(varianteD.map(x=>x.despues[0]).sort((a,b)=>a-b),[13,110,110,200,200])
  const tres=casos.filter(x=>x.despues[0]===3)
  assert.equal(tres.length,6)
  assert(tres.every(x=>x.variante!=='551d'))
  assert.equal(filas.filter(x=>x.variante==='551d').length,5)
  assert.deepEqual(comparacion.map(x=>[x.ancla,x.paralelos.join(''),x.bordesIgualesSinAsterisco.join(''),x.con061]),
   [['110','HQ','',false],['027','','',true],['013','Q','Q',true],['200','HQ','Q',true]])
  assert.deepEqual(comparacion.map(x=>x.P),[d?[8,386]:[386,8],[81,61],[81,61],[8,61]])
  assert(comparacion.every(x=>x.tambienPrefijo.length===0))
 }
}
if(require.main===module){
 comprobar()
 if(process.argv[2]){
  const hash=require('node:crypto').createHash('sha256').update(fs.readFileSync(process.argv[2])).digest('hex')
  assert.equal(hash,'20c35b2c74257086e7217687e9d10fc8b3726e63e93139b24dd3d21e584c865e')
 }
 console.log(JSON.stringify([0,1].map(calcular),null,2))
}
module.exports={calcular,comprobar}

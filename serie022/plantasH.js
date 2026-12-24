'use strict'
// R219–R220. Comparar el pasaje señalado por Davletshin y la serie de R199.
// No se sustituyen signos dañados ni se identifica una especie a partir de su silueta.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {datos}=require('./graficos.js')
const {plantilla,evaluar,ventanas}=require('./permutacionExacta.js')
const listas=require('./repeticionesListas.json')
const f=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(f.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function estudiar(d){
 const ed=datos[d],nombre=d?'Hb11':'Hv11',lineas=M[d]
 const g=lineas.find(([n])=>n===nombre)[1]
 const grupos=signo=>g.flatMap((a,i)=>a.includes(signo)?[i+1]:[])
 const codigos=(desde,hasta)=>g.slice(desde-1,hasta).map(a=>a.map(n=>String(n).padStart(3,'0')).join('.'))
 // Toda la línea, también las uniones internas y los límites de grupo.
 const total=lineas.map(([l,x])=>[l,x.flat().map(Math.abs)])
 const localizar=(s,a,b)=>s.filter((c,i)=>c===a&&s[i+1]===b).length
 const marcas=total.map(([l,s])=>[l,localizar(s,15,22)]).filter(([,n])=>n)
 const hv=g.flat().map(Math.abs)
 const bases=grupos(22)
 const adyacentes=bases.map(i=>[i,...codigos(i-1,i+1)])
 const comp=ed.H.entre.flatMap(o=>o.componentes)
 const r1=codigos(21,d?28:27), r2=codigos(d?40:39,d?44:43)
 const comun=s=>[...new Set(s.join('.').split('.').map(Number).filter(n=>comp.includes(n)))]
 return {edicion:ed.edicion,linea:nombre,adyacentes,serie015022:marcas,
  marcaEnVerso:localizar(hv,15,22),marcaEnVersoInversa:localizar(hv,22,15),hay015:hv.includes(15),
  recto:ed.H.delimitadores,con068:r1,conArcos:r2,interseccionConIntervalosCerrados:[comun(r1),comun(r2)],
  posiciones068:grupos(68),posicionesArco:[40,41,42].map(c=>[c,grupos(c)])}
}
function formula(){
 const t=listas.find(x=>x.lista.startsWith('Taros'))
 const todos=Array.from({length:t.n},(_,i)=>i+1)
 const sumar=k=>({...t,repeticiones:t.repeticiones.concat(Array.from({length:k},()=>todos))})
 const a=ventanas(t),b=ventanas(sumar(1)),c=ventanas(sumar(2))
 assert.equal(a.length,2)
 const error=Math.max(...a.flat().map((v,i)=>Math.abs(v-b.flat()[i])))
 assert(error<1e-12)
 assert(c.flat().every(x=>x===0))
 return [true,false].map(fusion=>{
  const p=plantilla(fusion),sin=evaluar(p,t),una=evaluar(p,sumar(1))
  assert.deepEqual(sin,una)
  return {fusion,sin,una,dos:'sin varianza',maxDiferenciaNormalizada:error}
 })
}
function comprobar(){
 const h=[0,1].map(estudiar),taros=formula()
 for(const [i,r] of h.entries()){
  assert.equal(r.hay015,false)
  assert.equal(r.marcaEnVerso+r.marcaEnVersoInversa,0)
  assert.deepEqual(r.adyacentes.map(a=>a[0]),i?[2,18,32,33]:[2,18,31,32])
  assert.equal(r.recto.length,i?8:6)
  assert.equal(r.serie015022.reduce((s,[,n])=>s+n,0),i?22:20)
  assert.deepEqual(r.interseccionConIntervalosCerrados,[i?[5,59]:[59,5],[]])
 }
 return {h,taros}
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={comprobar}

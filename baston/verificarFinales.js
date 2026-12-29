'use strict'
// Uso desde la raíz. Las rutas de datos se resuelven desde el directorio de ejecución.
const assert=require('node:assert/strict')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const [csv,tablas,corpus]=process.argv.slice(2)
if(!csv||!tablas||process.argv.length>5){
 console.error('Uso: node baston/verificarFinales.js I.csv tablets.json [corpus_rapanui.csv]')
 process.exit(2)
}
function probar(nombre,args){
 const r=execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),...args,'--verificar'],{encoding:'utf8'}).trim()
 assert.equal(r,'OK '+nombre)
 console.log(r)
 return require('./'+nombre+'.json')
}
const nombres=['ordenFinales','vecinosFinales','tramosFinales','vozFinales','formulasFinales','buscarFinal','vocabularioFinal','paresHaga','salidaFinales']
const calculos=nombres.map(n=>probar(n,[csv,tablas]))
const [a,b,c,d,e,f,g,h,i]=calculos
const j=corpus?probar('hagaHistorica',[corpus]):require('./hagaHistorica.json')
if(!corpus)console.log('Se revisa el JSON de B384 sin regenerarlo. Para el décimo cálculo se necesita el CSV de R198.')
for(const obj of calculos){
 assert.equal(obj.hashM,a.hashM)
 assert.deepEqual(obj.firmas,a.firmas)
}
for(const [k,t] of a.casos.entries()){
 for(const x of Object.values(t.modos))assert.equal(x.total,50191)
 assert.deepEqual(t.seq.map(r=>r.length),[4,3,3])
 assert.equal(t.modos.final.supersecuencia.min,5)
 assert.equal(t.modos.final.supersecuencia.n,1)
 assert.equal(t.modos.cuerpo.supersecuencia.n,70)
 assert.deepEqual(t.modos.final.costes.map(z=>z.n),[1,2,1,1,1])
 assert.deepEqual(a.permutaciones[k].distribucion,{0:792,1:36,2:24,3:12})
 assert.deepEqual(a.permutaciones[k].observados[0].slice(1),['110','27','13','200'])
}
for(const u of b.capas)for(const t of u.contrastes){
 assert.equal(t.perfiles[0].tres,0)
 if(t.par[0]===13)assert.equal(t.perfiles[0].iz,0)
}
const simples=b.capas[0].contrastes.flatMap(t=>t.cruces.filter(x=>x[2]==='111').map(x=>x.slice(0,2).sort().join('/'))).sort()
assert.deepEqual(simples,['Hr5#56/Qr5#47','Pr5#40/Pr5#44'])
const largos=c.capas[0].juegos[0].filas
assert.equal(largos.length,45)
assert.deepEqual(largos.filter(y=>y.iz.n+y.de.n>=8).map(y=>[y.a,y.b,y.iz.n,y.de.n]),[['Qr5#47','Hr5#56',2,6]])
assert.equal(c.quince.filter(t=>t.s==='15b').length,3)
for(const k of [0,1]){
 const z=d.resultados[k]
 assert.deepEqual(z.comunes,['Ev6'])
 const n=z.contrastes.find(t=>t.solo&&t.x===27).cruce[0][1]
 assert.deepEqual([n.n,n.real],[13,7])
 const r=e.resultados[k]
 assert.equal(r.solos.filter(t=>t.cerca.length).length,7)
 const inv=r.inversa.find(t=>t.k==='dos').total
 assert.deepEqual(inv,[10,6,k?8:9,9])
 for(const t of f.resultados[k]){
  const u=t.pruebas[0].ajuste
  assert.deepEqual(u.primero,[27])
  assert.equal(u.tabla[0].h,inv[t.r+1])
  assert.equal(u.total,inv[0])
  if(!t.r)for(const p of t.pruebas)assert.deepEqual(p.ajuste.primero,[27])
 }
 const w=g.resultados[k].lista.find(t=>t.x===27&&t.r===0&&t.solo&&t.k==='todo')
 assert.deepEqual(w.ganan,[17])
 assert.equal(w.casos,13)
 const pares=h.resultados[k].pares
 assert.equal(pares.length,3)
 assert.deepEqual(pares.filter(x=>x.comunes[1].length).map(x=>[x.a.id,x.b.id,x.comunes[1]]),[['Cb6','Cb7',[27]]])
}
for(const t of i.capas){
 assert.equal(t.vecinas.length,1)
 assert.deepEqual(t.cercanos.map(u=>u.u),[['27','15','97','110']])
 assert.equal(t.patrones.length,0)
}
assert.deepEqual([j.tablas,j.filas,j.recuento.hanga,j.recuento.tere,j.recuento.rave,j.casos.length],[94,2960,92,26,0,0])
assert.equal(j.ejemplos.filter(t=>t.o).length,11)
console.log('OK B390 · Cruces entre archivos. Resultados regenerados '+(corpus?'10/10':'9/10'))

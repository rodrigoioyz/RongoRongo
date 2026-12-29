// B145. Desde la raíz del proyecto, node baston/verificarPapeles.js I.csv
'use strict'
const path=require('node:path')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const csv=path.resolve(process.argv[2]||'I.csv')
assert(fs.existsSync(csv),'Falta el CSV original del Bastón')
const nombres=["marcosVoz","calibrarVoz","coberturaPapeles","puenteVoz","sucesion","corteAlterno","finalesVoz","movilidad","versosSeguidos","anclasAa2","transferirAa2","despuesTuu","competenciaHau","ordenIntransitivo","omitirY","tresPuestos"]
const datos={}
for(const n of nombres){
 const f=path.join(__dirname,n+'.js')
 const r=execFileSync(process.execPath,[f,csv,'--verificar'],{encoding:'utf8',cwd:path.dirname(__dirname),maxBuffer:4e6})
 console.log(r.trim())
 datos[n]=require('./'+n+'.json')
 assert(fs.existsSync(path.join(__dirname,n+'.md')))
}
for(const k of ['sha256','hashM']){
 const valores=Object.values(datos).map(t=>t[k]).filter(Boolean)
 assert(valores.length>3)
 assert.equal(new Set(valores).size,1)
}
const {marcosVoz,calibrarVoz,coberturaPapeles,puenteVoz,sucesion,versosSeguidos,anclasAa2,transferirAa2,despuesTuu,competenciaHau,ordenIntransitivo,omitirY,tresPuestos}=datos
for(const d of ['D1','D2']){
 assert.equal(marcosVoz[d].listado.length,83)
 assert.equal(marcosVoz[d].listado.reduce((n,x)=>n+x.filas.length,0),4224)
 assert.equal(calibrarVoz[d].principal.pasa,false)
 assert.equal(puenteVoz[d].grupos.XY.solicitados,190)
 assert.equal(puenteVoz[d].grupos.XY.ocasiones,0)
 assert.deepEqual(anclasAa2[d].v,[2])
 assert.deepEqual(anclasAa2[d].r,[2])
 assert.equal(despuesTuu[d].casos.length,transferirAa2[d].nFrases+1)
}
const p=coberturaPapeles.principal
assert.equal(p.entero.ambas.total.todos,0)
assert.equal(p.base.ambas.total.todos,3)
assert.equal(sucesion.literal.filas.length,115)
assert.equal(versosSeguidos.normal.n,61)
assert.deepEqual(competenciaHau.puestos[0].grupos.map(t=>t.length),[2,3,1])
assert.equal(ordenIntransitivo.antiguo.minimo.vs,654)
assert.equal(omitirY.literal.resumen.distintos,p.base.ambas.total.n)
assert.deepEqual(tresPuestos.literal,tresPuestos.numerica)
assert.equal(tresPuestos.informe.length,12)
for(const [a,,c] of tresPuestos.literal)assert(omitirY.literal.casos.some(q=>q.ref===c&&q.matches.some(x=>x.ref===a)))
for(const e of [0,1]){
 const v=tresPuestos.informe.map(q=>q.ed[e])
 assert.equal(v.filter(q=>q.conBarra.length).length,2)
 assert.equal(v.filter(q=>q.hallazgos.length).length,e?6:10)
}
console.log('OK. '+nombres.length+' cálculos y controles entre resultados. Las anotaciones de las fuentes requieren cotejo manual.')

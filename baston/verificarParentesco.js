// B287 · node baston/verificarParentesco.js I.csv tablets.json
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const assert=require('node:assert/strict')
const args=process.argv.slice(2).map(f=>path.resolve(f))
assert.equal(args.length,2,'Indicar I.csv y tablets.json')
const programas=['segundaMencion','ramas087','reciprocos','anclasKeiti','vozRelaciones','enlace078','extremos090','ventana088']
const d={}
for(const p of programas){
 execFileSync(process.execPath,[path.join(__dirname,p+'.js'),...args,'--verificar'],{cwd:path.dirname(__dirname),stdio:'inherit'})
 d[p]=require('./'+p+'.json')
 assert.deepEqual(d[p].firmas,d.segundaMencion.firmas)
 assert.equal(d[p].hashM,d.segundaMencion.hashM)
}
const r=d.extremos090
assert.deepEqual(d.segundaMencion.salidas[0].noventa,{SS:6,SM:2,MS:1,MM:0})
assert.deepEqual(d.ramas087.centros.filter(t=>t.a.includes(21)).map(t=>[t.l,t.k-1,t.z[0]]),r.fuente.map(t=>[t.l,t.k,Number(t.z)]))
assert.deepEqual(r.rondas[0].cruces.map(t=>t.x),['090'])
assert.deepEqual(r.cortesCruzados.map(t=>t.z),[['291','224','755'],['224','755'],['291','755'],['755']])
assert.deepEqual(r.barridos.map(a=>a.filter(t=>t.cumple).length),[1,0])
for(let e=0;e<2;e++){
 assert.equal(d.reciprocos.tablas[e].every(t=>t.cruces.length===0),true)
 assert.deepEqual(d.anclasKeiti.casos[e].filter(t=>!t.duda).map(t=>Object.keys(t.pruebas[0].mejores)),[['52'],['32']])
 assert.equal(d.vozRelaciones.seleccion[e]['87+88'].total.k,4)
 assert.deepEqual(d.enlace078.oral[e].comunes,[3])
 assert.equal(d.enlace078.oral[e].cierres.length,7)
 assert.deepEqual(d.ventana088.contraste[e][0].objetivos.map(t=>t.oculto),[[88],[88]])
}
console.log('OK · ocho análisis y controles cruzados B261–B287')

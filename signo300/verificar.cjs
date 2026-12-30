'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process'),crypto=require('node:crypto')
const [datos,xml]=process.argv.slice(2)
assert(datos&&xml,'Usar node signo300/verificar.cjs RUTA_DATOS RUTA_XML')
const tareas={uniones:['uniones'],postura:['postura','figuras'],marcos:['resto','borde','testigos'],
 puestos:['puestos'],externos:['externos'],serie:['serie','literales'],tahua:['tahua'],marcas:['marcas'],derecha:['derecha']}
const txt=v=>v.replace(/\r\n/g,'\n').replace(/\n+$/,'')
const ruta=p=>path.join(__dirname,p)
const abrir=p=>txt(fs.readFileSync(ruta(p),'utf8'))
const correr=(k,...argv)=>txt(execFileSync(process.execPath,[ruta(k+'.cjs'),datos,xml,...argv],{encoding:'utf8',maxBuffer:3000000}))
const resultados={}
for(const [k,tablas] of Object.entries(tareas)){
 const r=JSON.parse(correr(k))
 assert.deepEqual(r,JSON.parse(abrir(k+'.json')),k)
 resultados[k]=r
 for(const t of tablas)assert.equal(correr(k,'--tabla='+t),abrir(t+'.tsv'),t)
 console.log('OK '+k+' y '+tablas.join(', '))
}
const {uniones,postura,marcos,puestos,externos,serie,tahua,marcas}=resultados
assert.equal(uniones.bases.length,23)
assert.equal(uniones.casos,32)
assert.equal(postura.serie.filter(t=>t.capa==='T').reduce((a,t)=>a+t.n071,0),5)
assert.deepEqual(marcos.resumen.map(t=>[t.n,t.iguales,t.confirmados,t.sitiosFirmes,t.igualesFirmes]),[[12,1,10,13,0],[13,1,10,13,0]])
assert.equal(marcos.sinFocos,175)
const lista=abrir('puestos.tsv').split('\n').slice(1)
assert.equal(new Set(lista.map(t=>t.split('\t')[0])).size,25)
assert.equal(lista.length,25)
assert.equal(puestos.balance.find(t=>t.tipo==='foco').n,2)
assert.equal(externos.ventanas.length,11)
assert.equal(serie.literales.length,9)
for(const capa of ['D1','D2'])assert.deepEqual(serie.filas.filter(t=>t.capa===capa&&t.fases==='directa').map(t=>t.despues).sort((a,b)=>a-b),[73,73,73,300,642])
assert.deepEqual(tahua.detalle.map(t=>t.superior),['074fy','021'])
assert.equal(marcas.ambas.reduce((s,t)=>s+t.ambas,0),4)
assert.deepEqual(resultados.derecha.todo,['Ia01#55.1','Ia01#96.1'])
assert.equal(resultados.derecha.comienzos.length,26)
assert.equal(resultados.derecha.filas.filter(v=>v.objetivo&&v.escalaGrupo).length,4)
const svg=correr('tahua','--svg')
assert.equal((svg.match(/<path /g)||[]).length,18)
for(const [k,sha] of Object.entries({'lamina.png':'cde64825c85e4cd5f4db496f71fba7e0b324c7101861872fd3c8a992a9befb0b','Ab2.png':'4559869a8da0e261a43c373ba29e02efd1c4cf7cb32c415f88f5f1e3eb255938'}))
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(ruta(k))).digest('hex'),sha,k)
console.log('9 JSON, 13 TSV, salida SVG y dos PNG verificados.')

'use strict'
// Ejecutar en la raíz del repositorio. No escribe en el árbol.
const {execFileSync}=require('node:child_process')
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const [csv,png]=process.argv.slice(2)
assert(csv&&png,'Indicar las rutas de I.csv y Barthel_I.png')
const leer=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n')
const ejecutar=(k,...args)=>execFileSync(process.execPath,[path.join(__dirname,k+'.cjs'),...args],{encoding:'utf8',maxBuffer:5000000}).replace(/\r\n/g,'\n')
for(const k of ['cotejoBordes','muestra','prueba','contrastes','descomponer','trios','ediciones','externo','cobertura','calco']){
 const f=(k==='cotejoBordes'?'marcas':k)+'.json'
 assert.deepEqual(JSON.parse(ejecutar(k,k==='calco'?png:csv)),JSON.parse(leer(f)),f)
 console.log('OK',f)
}
assert.equal(ejecutar('prueba',csv,'--sitios').trimEnd(),leer('sitios.tsv').trimEnd())
assert.equal(ejecutar('procedencia',csv).trimEnd(),leer('procedencia.tsv').trimEnd())
assert.equal(ejecutar('externo',csv,'--sitios').trim().split('\n').length,15393)
const {lista}=JSON.parse(leer('trios.json'))
const marcas=lista.flatMap(t=>[...(['ambas','antes'].includes(t.clase)?[t.izq.ref]:[]),...(['ambas','despues'].includes(t.clase)?[t.der.ref]:[])])
const dobles=lista.filter(t=>t.clase==='ambas').flatMap(t=>[t.izq.ref,t.der.ref])
assert.deepEqual([marcas.length,new Set(marcas).size,dobles.length,new Set(dobles).size],[88,63,18,16])
console.log('OK sitios.tsv, procedencia.tsv, número de filas externas y barras distintas')
console.log(ejecutar('probarPanel',png).trim())
console.log('Verificación completa')

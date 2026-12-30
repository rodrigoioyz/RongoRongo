'use strict'
// Desde la raíz del repositorio. No escribe archivos.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const [datos,xml]=process.argv.slice(2)
assert(datos&&xml,'Se necesitan las carpetas de datos y de XML')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const correr=(p,...args)=>execFileSync(process.execPath,[path.join(__dirname,p+'.cjs'),...args],{encoding:'utf8',maxBuffer:10000000}).replace(/\r\n/g,'\n')
const op={
 literal:[datos],perfiles:[datos],cruce:[datos],copias:[datos],bloques:[datos],
 entorno:[datos],trazos:[xml],imagen:[xml],mixtas:[xml],rasgos:[xml],posicion:[datos,xml],frecuencia:[datos],local:[datos],exactas:[xml]}
for(const [k,args] of Object.entries(op)){
 if(k==='exactas'&&process.argv.includes('--breve')){console.log('Se omite el recuento exacto');continue}
 assert.deepEqual(JSON.parse(correr(k,...args)),JSON.parse(leer(k+'.json')),k)
 console.log('OK',k+'.json')
}
for(const [f,k,s] of [['formas','literal','--formas'],['perfiles','perfiles','--tabla'],['copias','copias','--tabla'],['entorno','entorno','--tabla'],['dibujos','imagen','--sitios']]){
 assert.equal(correr(k,...op[k],s).trimEnd(),leer(f+'.tsv').trimEnd(),f)
 console.log('OK',f+'.tsv')
}
const en=JSON.parse(leer('imagen.json')),ex=JSON.parse(leer('exactas.json'))
assert.equal(en.datos.length,35)
for(const t of ex)assert.equal(t.auc,en.datos.find(r=>r.forma===t.forma).auc)
const test=correr('cruce',datos,'--sitios').trim().split('\n')
assert.equal(test.length,13064)
assert.equal(new Set(test.map(v=>v.split('\t')[0])).size,13064)
console.log('OK correspondencias de 13.063 lugares')
console.log(correr('visor',datos,xml).trim())

'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const [datos,xml]=process.argv.slice(2)
assert(datos&&xml,'Indique las carpetas de datos y XML')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n').trimEnd()
const correr=(k,...args)=>execFileSync(process.execPath,[path.join(__dirname,k+'.cjs'),...args],
 {encoding:'utf8',maxBuffer:2000000}).replace(/\r\n/g,'\n').trimEnd()
const entradas=k=>['cotejo','cajas','borde','combinadas'].includes(k)?[datos,xml]:[datos]
for(const k of ['base','transferencia','paralelos','contacto','cotejo','sensibilidad','cajas','individual','puesto','borde','cortos','combinadas']){
 const f=k+'.json'
 assert.deepEqual(JSON.parse(correr(k,...entradas(k))),JSON.parse(leer(f)),f)
 console.log('OK',f)
}
for(const [k,p,op] of [['base','bases'],['transferencia','predicciones'],['individual','individual'],['puesto','direccion'],
 ['puesto','sitios073','--lugares'],['borde','borde'],['cortos','cortos'],['balance','balance']]){
 const f=p+'.tsv'
 assert.equal(correr(k,...entradas(k),op||'--tabla'),leer(f),f)
 console.log('OK',f)
}
const v=JSON.parse(leer('transferencia.json'))
assert.equal(v.estratos.reduce((a,t)=>a+t.nf*(t.n-t.nf),0),1667)
assert.equal(v.resumen.auc,0.4163255499)
assert.equal(leer('balance.tsv').split('\n').length,34)
assert.equal(leer('predicciones.tsv').split('\n').length,1091)
assert.equal(leer('borde.tsv').split('\n').length,812)
assert.equal(leer('sitios073.tsv').split('\n').length,70)
console.log('OK 12 JSON, 8 TSV, 33 bases, 1090 predicciones y 811 pares de dibujos')

'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const datos=path.resolve(process.argv[2]||'.')
const modulos=['entrada','retorno','eleccion','distancia','sustitucion','bordes','empalme','orden','alternancia','repertorio','lamina']
for(const nombre of modulos)execFileSync(process.execPath,[path.join(__dirname,nombre+'.cjs'),datos,'--verificar'],{stdio:'inherit'})
function leer(nombre){
 const [h,...filas]=fs.readFileSync(path.join(__dirname,nombre+'.tsv'),'utf8').replace(/\r\n/g,'\n').trimEnd().split('\n')
 return filas.map(s=>Object.fromEntries(h.split('\t').map((k,i)=>[k,s.split('\t')[i]??''])))
}
const serie=(nombre,cond,c)=>leer(nombre).filter(t=>t.c===c&&cond(t))
for(const c of ['T','D1','D2']){
 const lista=(nombre,f)=>serie(nombre,f,c)
 assert.equal(lista('retorno',t=>t.despues==='005'&&t.continuo==='1').length,c==='D2'?5:4)
 assert.equal(lista('tras073',t=>t.tras==='001').length,3)
 assert.deepEqual(lista('empalme',t=>['P','Q'].includes(t.ref[0])).map(t=>+t.longitud).sort((a,b)=>a-b),[0,11])
 assert.equal(lista('distancia',t=>t.tipo==='directo'&&t.cuatro==='sí').length,4)
 assert.equal(lista('objetivos',t=>t.tipo==='par').length,1)
 assert.equal(lista('objetivos',t=>t.tipo==='vuelta').length,0)
 assert.equal(lista('sustitucion',t=>t.n==='2'&&t.lados!=='0').length,0)
 assert.equal(lista('orden',t=>t.tope==='Infinity'&&t.letra==='0'&&t.invertido==='1').length,1)
 assert.equal(lista('alternancia',t=>t.n93==='1'&&t.n95==='4'&&t.de==='7').length,2)
}
const tasas=serie('tasas',t=>t.tipo==='306.003a exacto'&&t.muestra==='todos','T')
assert.deepEqual(tasas.map(t=>[t.legibles,t.aciertos028]),[['11','7']])
console.log('OK controles de contenido T, D1 y D2')

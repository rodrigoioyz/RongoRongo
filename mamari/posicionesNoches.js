// R252–R253. node mamari/posicionesNoches.js [--verificar]
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>JSON.parse(fs.readFileSync(path.join(__dirname,p),'utf8'))
const fechas=leer('fechas1886.json'),lineas=leer('pasajeSa6.json').ediciones
const M='Mauri Nui',U='Mutu',K='Mauri Kero',T='Rongo Tane',R='Rongo'
const intervalo=fechas.etiquetas.find(x=>x.nombre==="Omutu").hastaOari
assert.equal(intervalo,3)
const {listas}=leer('ave600.json').cuenta
const coordenadas=lineas.map(({edicion,Ca8,comienzoDeLasLunas:g})=>{
 assert.deepEqual(Ca8.slice(g-2,g+4),[[600],[40],[40],[40],[40],[40]])
 return {edicion,ave:g-1,crecientes:Array.from({length:5},(_,i)=>g+i)}
})
const modelos=[]
for(const k of [1,0])for(const s of [0,1])for(const b of [0,1]){
 const tramo=[...(s?[R]:[]),T,M,...(k?[K]:[]),U,'Tireo','posterior 1','posterior 2']
 const lunas=tramo.slice(b,b+5)
 const mauri=lunas.indexOf(M)+1,mutu=lunas.indexOf(U)+1
 const d=mutu+intervalo-lunas.length
 assert.equal(lunas.length,5)
 assert.equal(mauri,2+s-b)
 assert.equal(mutu,3+k+s-b)
 assert.equal(mutu-mauri,1+k)
 if(k)assert.equal(d,mauri+fechas.hastaOariDesdeMauri-5)
 modelos.push({k,s,b,primeraNoche:tramo[0],nocheDelAve:b?tramo[0]:null,lunas,mauri,mutu,d})
}
for(const k of [1,0]){
 const cat=modelos.filter(x=>x.k===k)
 assert.deepEqual(cat[0].lunas,cat[3].lunas)
 assert.equal(new Set(cat.map(x=>x.lunas.join('|'))).size,3)
}
const atras=[0,1,2,3].map(d=>({d,quintoRespectoAlHito:0-d,mutu:5+d-intervalo,
 mauriConIntermedia:5+d-fechas.hastaOariDesdeMauri,mauriSinIntermedia:5+d-intervalo-1}))
// El mismo nombre Hiro puede caer a distancias distintas del mismo Mutu.
// No se identifica por defecto Hiro o Ari con una fase astronómica.
const nombres=listas.filter(x=>x.seisCinco&&/^RPN/.test(x.id)).map(({id,orden})=>{
 const distancia=(a,b)=>orden.includes(b)?orden.indexOf(b)-orden.indexOf(a):null
 return {id,mutuHastaAri:distancia('mutu','ʔari/ʔari'),mutuHastaHiro:distancia('mutu','firo')}
})
const salida={coordenadas,intervalo,atras,modelos,nombres}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,leer('posicionesNoches.json'))
 console.log('R252–R253 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')

// B122. node baston/verificarGramatica.js I.csv
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process')
if(!process.argv[2])throw Error('Indique la ruta a I.csv')
const csv=path.resolve(process.argv[2])
const estudios=['segundoEnlace','formulasCanto','copiasInternas','entreBarras','longitudFormula','puestoLocal',
 'enumeraciones','campoExtra','escala','unionExterna','dosNombres','transferirGv7']
for(const nombre of estudios){
 const mensaje=execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),csv,'--verificar'],{encoding:'utf8'})
 console.log(mensaje.trim())
}
const leer=nombre=>require('./'+nombre+'.json')
const enlaces=leer('segundoEnlace'),barras=leer('entreBarras'),local=leer('puestoLocal'),esc=leer('escala')
assert.equal(enlaces.trios.N,218)
assert.deepEqual(barras.todos.universal,['076'])
assert.equal(barras.todos.N,local.simples.n+local.multiples.n+local.fuera.length)
assert.equal(barras.todos.N+leer('longitudFormula').control.firmes,77)
const enum4=leer('enumeraciones').literal
assert.equal(enum4.distintos.length+enlaces.P.length,enum4.resumen.cuatro[0])
assert.equal(esc.posiciones.filter(t=>t.n===4&&t.p===2&&t.s!=='022f').length,9)
assert.equal(esc.total.filter(t=>t.grupo==='B115').length,leer('campoExtra').matrices.length)
for(const x of ['D1','D2']){
 const exterior=leer('dosNombres')[x].casos.filter(t=>t.estricto)
 const control=leer('transferirGv7')[x]
 assert.equal(exterior.length,1)
 assert.deepEqual(exterior[0].v,control.G.CL[0].v)
 assert.equal(control.grupos.CL.length+control.componentes.CL.length,0)
}
const fuente=fs.readFileSync(path.join(__dirname,'../mamari/Rongorongo_G-v_Small_Santiago.jpg'))
assert.equal(require('node:crypto').createHash('sha256').update(fuente).digest('hex'),'2be0ef448e2ea8295932cfbc75ae0183e24310a983e32abb30b58c025f158e74')
const png=fs.readFileSync(path.join(__dirname,'Gv7-730.png'))
assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1536,232])
console.log('OK',estudios.length,'resultados, coherencia entre tablas, fuente y dimensiones del recorte')

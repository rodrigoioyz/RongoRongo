'use strict'
// B556. Comprobar los cálculos sin red. Solo se necesitan los archivos de la rama.
const {execFileSync}=require('node:child_process')
const path=require('node:path'),assert=require('node:assert/strict')
const modulos=['sitiosEspacio','registroHv6','brazoI','brazoA','escalaA',
 'mismaLineaI','contornoI','contornoAHP','franja']
for(const nombre of modulos){
 execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),'--verificar'],{stdio:'inherit'})
}
const a=require('./brazoA.json'),i=require('./brazoI.json'),d=require('./mismaLineaI.json')
assert.equal(a.resultados.length+i.valores.length,8)
assert.ok(a.resultados.every(p=>p.ladoCodo>0))
assert.ok(i.valores.every(p=>p.dx>0&&p.dy>0))
assert.ok(require('./escalaA.json').pares.every(p=>p.alto>0&&p.ancho<0&&p.solapamiento3>0))
assert.deepEqual(d.medidas.filter(p=>p.I===4).map(p=>[p.c,p.D,p.alcance,p.separacion]),
 [[384,22,16,6],[386,22,16,6]])
assert.equal(d.completos.flatMap(g=>g.pares).filter(p=>p.orden==='indeterminado').length,6)
assert.ok(d.simples.flatMap(g=>g.pares).every(p=>p.orden==='indeterminado'))
const {corte,pruebas}=require('./contornoAHP.json'), control=pruebas.find(p=>p.u===128)
const tope=require('./bandasAHP.json').filter(p=>p.fin/p.H<corte).map(p=>[p.I,p.G])
assert.deepEqual(tope,[['Pv7',62],['Pv11',47],['Pv11',53]])
assert.deepEqual([control.todos.aciertos,control.todos.sinMedida],[6,1])
const {externo,porLinea}=require('./franja.json')
assert.deepEqual([externo.aciertos,externo.errores,externo.ausencias],[6,3,1])
assert.deepEqual(porLinea.map(g=>g.aciertos),[0,0,3])
console.log('OK B543–B556 · nueve cálculos y comprobaciones del balance')

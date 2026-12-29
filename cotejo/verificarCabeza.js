'use strict'
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const pruebas=['cruceCabeza','reservaCabeza','familiaCabeza','colaCuatro','sitio605','permuta605','fragmentoF']
for(const nombre of pruebas){
 execFileSync(process.execPath,[nombre+'.js','--verificar'],{cwd:__dirname,stdio:'inherit'})
}
const [cruce,reserva,familia,cola,sitio,permuta,fragmento]=pruebas.map(p=>require('./'+p+'.json'))
assert.deepEqual(cruce.datos[0].dos,{'10':[98,1,0],'11':[7,5,0],'00':[6886,17,62],'01':[76,2,0]})
assert.deepEqual(cruce.datos[0].validos,[7067,25,62])
const v=reserva.datos[0].fig.z
assert.deepEqual([v.A.aciertos,v.B.aciertos,v.A.partes.reduce((s,t)=>s+t.n,0)],[68,69,87])
assert.deepEqual(familia.datos.map(d=>d.sinPiezas.resto),[[32,0,0],[41,0,0],[47,0,0]])
for(let i=0;i<3;i++){
 assert.deepEqual(cruce.datos[i].uno['11'],[8,6,0])
 assert.deepEqual(cruce.datos[i].dos['11'],[7,5,0])
 assert.deepEqual(cola.datos[i].corridas.map(t=>[t.id,t.veces,t.antes.at(-1)]),[['Ab5',3,[752]],['Cb8',2,[99]],['Cb11',2,[99]]])
 assert.equal(sitio.datos[i].marcados.length,6)
 const a=permuta.datos[i].A
 assert.deepEqual(a.map(t=>[t.id,t.porGrupo.conservarDerecha,t.porGrupo.traer605]),[['Ab3',4,5],['Ab5',3,4]])
 for(const t of a){
  assert.equal(t.porGrupo.esPermuta,false)
  assert.equal(t.porComponente.traer605,t.porComponente.conservarDerecha)
 }
}
for(const e of fragmento.escenarios)assert.deepEqual(e.con003,[8,6,0])
assert.deepEqual(fragmento.ambasEnBlanco.uno['01'],[95,2,0])
assert.deepEqual(fragmento.sinFa2.dos['11'],[7,5,0])
assert.deepEqual(fragmento.escenarios.find(t=>t.nombre==='ambos_Barthel').sin003,[96,2,1])
console.log('OK B608-B618. Siete pruebas y controles cruzados.')

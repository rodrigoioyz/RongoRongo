// B347 · node baston/verificarAlcance.js I.csv tablets.json
'use strict'
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const args=process.argv.slice(2)
assert.equal(args.length,2,'Uso: node baston/verificarAlcance.js I.csv tablets.json')
const run=(nombre,extra)=>execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),...extra],{encoding:'utf8'}).trim()
for(const nombre of ['cortesVisor','alcance021','notasRecitado','variantes13','serieK','perfilesS','repeticiones13']){
 const resultado=run(nombre,[...args,'--verificar'])
 assert.equal(resultado,'OK '+nombre)
 console.log(resultado)
}
const I6=run('puntosI6',[]).split(/\r?\n/).map(s=>JSON.parse(s.slice(s.indexOf(' ')+1)))
assert.equal(I6.length,3)
for(const p of I6){
 assert.equal(p.length,4)
 assert.ok(p.every(t=>t.id==='duda'?t.alto===14&&t.hueco===1:[8,9].includes(t.alto)&&t.hueco>=3&&t.hueco<=5))
}
assert.equal(I6[1].find(t=>t.id==='I6').alto,8)
console.log('OK puntosI6')
const [c,a,m,v,k,r]=['cortesVisor','alcance021','notasRecitado','variantes13','serieK','repeticiones13'].map(x=>require('./'+x+'.json'))
for(const t of [a,m,v,k,r])assert.equal(t.hashM,c.hashM)
for(const t of [a,v,k,r])assert.deepEqual(t.firmas,c.firmas)
assert.deepEqual(c.partes.map(t=>[t.lineas,t.maximo.delta,t.maximo.n,t.maximo.errores]),[[14,1,2444,0],[11,1,602,0]])
const inicios=a.bases.filter(t=>t.base==='90.76')
assert.deepEqual(inicios.filter(t=>t.de==='87').map(t=>t.id),['I4','I5','I6'])
assert.equal(inicios.length,4)
assert.ok(inicios.every(t=>t.simples.length===61&&t.con87.length===1))
assert.equal(a.contrastes.find(t=>t.par==='21:90').sin.length,0)
assert.deepEqual(a.posS[0].map(t=>[t.k,t.iz,t.s,t.de]),[[14,'90f','90f:21f','70'],[30,'90f','90f:90f','70']])
assert.deepEqual(require('./perfilesS.json').ventanas.map(x=>x.id),a.posS[0].map(t=>t.id+'#'+t.k))
for(const [i,oral] of v.oral.entries()){
 assert.deepEqual(m.capas[i].map(t=>t.segmentos),[4224,4223,4221])
 assert.equal(oral.resumen.length,5)
 assert.equal(oral.resumen.reduce((s,t)=>s+t.n,0),216)
 assert.ok(oral.resumen.every(t=>t.grupos.every(g=>t.v?(g.u.length===1&&g.k<=t.G/2):(g.u.length===2&&t.G-g.k<3))))
 assert.deepEqual(v.ki[i].distintos,['Bv3#48','Cb2#34'])
 assert.equal(oral.particiones.filter(t=>t.dosSolo.length&&t.tresSolo.length).length,9)
 assert.equal(oral.local.find(t=>t.radio===2&&!t.v).propio.join(','),'5')
}
for(const [i,t] of v.contacto163.entries()){
 const campo=t.k.find(x=>x.id[0]==='K')
 const serie=k.slots[i].find(x=>x.id[0]==='K')
 assert.deepEqual([campo.k,campo.s,campo.de],[serie.inicio,serie.doce[1],serie.doce[2]])
 assert.equal(campo.k,12)
}
for(const [i,t] of r.estudios.entries()){
 const [,I,fuera]=t.tablas
 assert.deepEqual(I.controles.find(t=>t.c===13).n,5)
 assert.equal(I.controles.find(t=>t.c===13).huecos,0)
 assert.equal(fuera.controles.find(t=>t.c===13).huecos,i?3:1)
 const pares=fuera.cruce[1].cinco
 assert.equal(pares.length,i===3?24:20)
 assert.deepEqual(pares.filter(t=>t.dosLargos).map(t=>t.num),i?[13]:[])
 assert.deepEqual(pares.filter(t=>t.conCopias>=3).map(t=>t.num),i?[13]:[])
}
console.log('OK B320–B347 · ocho comprobaciones y cruces entre archivos')

// B260 · node baston/verificarPuesto087.js I.csv tablets.json
'use strict'
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const args=process.argv.slice(2).map(f=>path.resolve(f))
assert.equal(args.length,2,'Uso: node baston/verificarPuesto087.js I.csv tablets.json')
const d={}
const programas=['puesto087','quitar021','ocultar087','barrasPares','cruce755',
 'medirOtraEdicion','formas021','inicio150','seccion087','cierres087']
for(const k of programas){
 execFileSync(process.execPath,[path.join(__dirname,k+'.js'),...args,'--verificar'],{cwd:path.dirname(__dirname),stdio:'inherit'})
 d[k]=require('./'+k+'.json')
 assert.equal(d[k].hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
 assert.deepEqual(d[k].firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])
}
const H=d.puesto087.comun
const p=H.filter(x=>x.s.startsWith('021:'))
assert.deepEqual(p.map(t=>t.nX),[1,1,1,0,0])
assert.deepEqual(H.filter(t=>t.s==='087').map(t=>t.puesto),['Y','Y','Z','Y','Y','Y','Z'])
assert.deepEqual(p.map(t=>[t.l,t.k,t.hasta[0]]),d.seccion087.objetos.map(t=>[t.l,t.k,t.y]))
assert.equal(d.quitar021.letras.dos.length,0)
assert.deepEqual(d.quitar021.matrices.map(x=>x.dos.length),[0,2])
for(let e=0;e<2;e++){
 const a=d.ocultar087.matrices[e]
 assert.equal(a.cola.length,3)
 assert.equal(a.convocados.length,e+1)
 const hpq=a.control.filter(x=>x.derecha.some(t=>t.n===7&&t.otros.length===2))
 assert.equal(hpq.length,3)
 assert.deepEqual(hpq.map(t=>[t.id[0],t.a[0]]).sort(),[['H',87],['P',88],['Q',87]])
 for(const u of a.fuera)for(const r of u.pruebas)assert.equal(r.igual.length+r.distinto88.length,0)
 assert.equal(d.inicio150.matrices[e].hueco.length,2)
 assert(d.seccion087.matrices[e].every(q=>q.cortes[0][0]===6))
 const r=d.medirOtraEdicion.comun[e].sum
 assert.deepEqual(r.map(t=>[t.tres,t.n]),e?[[18,20],[21,37]]:[[19,20],[22,37]])
}
const b=d.barrasPares.salidas[0]
assert.deepEqual([b.bloques,b.casos,b.ig,b.di,b.gig,b.gdi],[24,85,71,72,6,4])
assert(Math.abs(b.tres.proporcion-1/300)<1e-12)
assert.deepEqual([b.longitud.barra,b.longitud.interior].map(a=>[a.filter(v=>v===3).length,a.length]),[[25,26],[28,44]])
for(const a of d.barrasPares.salidas){
 const E=a.detalle.flatMap(g=>g.datos)
 assert(!E.some(t=>t.s.startsWith('021:090')))
 for(const u of [a.tres,a.identidad]){
  const suma=Object.values(u.dist).reduce((x,y)=>x+y,0)
  assert.equal(suma,u.total)
 }
}
const c=d.cruce755.registros[0]
assert.deepEqual([c.n,c.completos,c.opuestos.length],[53,39,1])
assert.deepEqual(c.opuestos[0].map(x=>x.l),[6,8])
assert.deepEqual(d.inicio150.alternativas.map(t=>t.inversos.length),[1,0,0,0])
assert.deepEqual(d.inicio150.alternativas.map(t=>t.seleccion[2].prev.length),[1,2,0,1])
assert.equal(d.formas021.tablas[0].apilado21.n,12)
assert.equal(d.formas021.tablas[0].reducido21.n,12)
const sec=d.seccion087
assert.deepEqual([sec.filas[4].nMixtos,sec.filas[4].asignaciones,sec.sinI6[4].nMixtos,sec.sinTramo[4].nMixtos],[2,6,1,0])
for(const t of d.cierres087.datos){
 assert.equal(t.cierres.length,9)
 assert.deepEqual(t.resumen.slice(0,4).map(x=>x.aciertos),[0,0,4,4])
 assert.equal(t.resumen[2].usados.length,2)
}
console.log('OK B237–B260 · Diez salidas y controles cruzados. Las lecturas de los impresos se cotejan por separado.')

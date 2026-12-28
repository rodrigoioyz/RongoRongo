// B319 · node baston/verificarDosLados.js I.csv tablets.json
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const assert=require('node:assert/strict')
const args=process.argv.slice(2).map(f=>path.resolve(f))
assert.equal(args.length,2,'Indicar I.csv y tablets.json')
const programas=['formasTresCentros','dosProgenitores','henuaTresCentros','margenHenua','costeNombres','otrosMarcos','henuaFamilia','reglaCompleta']
const d={}
for(const p of programas){
 execFileSync(process.execPath,[path.join(__dirname,p+'.js'),...args,'--verificar'],{cwd:path.dirname(__dirname),stdio:'inherit'})
 d[p]=require('./'+p+'.json')
 assert.deepEqual(d[p].firmas,d.formasTresCentros.firmas)
 assert.equal(d[p].hashM,d.formasTresCentros.hashM)
}
assert.deepEqual(d.formasTresCentros.res.slice(0,3).map(t=>[t.signo,t.n,t.admisibles]),[['013',5,5],['001V',13,6],['087',7,5]])
assert.deepEqual(d.dosProgenitores.tabla.sin76.map(t=>t.fijas),[[],[]])
assert.deepEqual(d.costeNombres.filas.map(t=>t.id),d.dosProgenitores.filas.map(t=>t.id))
assert.deepEqual(d.costeNombres.informe.sin76.map(t=>t.minimo),[1,7])
assert.deepEqual(d.reglaCompleta.tipos.map(t=>t.id.length),[3,1,4,2,0,0,0,3])
assert.deepEqual(d.reglaCompleta.tablas.todas.map(t=>t.observados),[['MMMMP','PPPPM'],[]])
assert.deepEqual(d.reglaCompleta.pruebas.map(t=>[t.opuestos,t.n]),[[16,16],[16,16],[16,32]])
assert.equal(d.reglaCompleta.tablas.tresFiltros[0].distintos.length,0)
assert.equal(d.reglaCompleta.tablas.otras[0].distintos.length,0)
for(let e=0;e<2;e++){
 const h=d.henuaTresCentros.resumen[e],m=d.margenHenua.lista[e]
 assert.deepEqual(h.transferencia.map(t=>t.top[0].c),[6,6])
 assert.deepEqual(h.analisis.ambos.map(t=>t.aciertos),e?[3,5,7]:[4,6,7])
 assert.deepEqual(h.analisis['087'].map(t=>t.aciertos),[0,0,0])
 assert.deepEqual(m.abrir.map(t=>[t.id,t.signo,t.voz.at(-1)]),[['Ev6',[13],6]])
 assert.deepEqual(m.borde.map(t=>t.id),['Cb2'])
 assert.deepEqual(m.detalle.map(t=>t.id).sort(),Object.keys(d.henuaFamilia.objetivo).sort())
 assert.equal(d.otrosMarcos.comparacion[e].voz.filter(t=>t.coincide.length).length,6)
 assert.deepEqual(d.otrosMarcos.comparacion[e].tramos.map(t=>t.lista.at(-2).cuarto),[[110],[13],[13]])
 assert.equal(d.henuaFamilia.control[e].revisiones.filter(t=>t.acierto).length,0)
 assert.deepEqual(d.henuaFamilia.juntos[e].map(t=>[t.id,t.w]),[['Br3',15]])
}
assert.equal(d.henuaFamilia.oral.familia.contrastes[2].total,d.henuaTresCentros.conHenua)
console.log('OK · ocho análisis y controles cruzados B288–B319')

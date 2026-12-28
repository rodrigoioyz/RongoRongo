// B236 · node baston/verificarVoces.js I.csv tablets.json [keur.jpg dibujoEv.png]
'use strict'
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const args=process.argv.slice(2)
assert([2,4].includes(args.length),'Uso: node baston/verificarVoces.js I.csv tablets.json [keur.jpg dibujoEv.png]')
const [csv,t,foto,calco]=args.map(x=>path.resolve(x))
const tabla={
 otroNoventaDos:[],siluetasEv7:[],calcoSerie:[],moscasCa6:[],iheSinHakaua:[],
 interioresMetoro:[t],sentidoKeiti:[t],ordenEscrito:[],vecino087:[csv,t],voz087:[]
}
const d={}
for(const [k,params] of Object.entries(tabla)){
 execFileSync(process.execPath,[path.join(__dirname,k+'.js'),...params,'--verificar'],{cwd:path.dirname(__dirname),stdio:'inherit'})
 d[k]=require('./'+k+'.json')
 if(!['siluetasEv7','calcoSerie'].includes(k)){
  assert.equal(d[k].hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
 }
}
for(const i of [0,1]){
 const er=d.otroNoventaDos.matrices[i].er9
 assert.deepEqual(er.segmento,[700,701])
 assert.deepEqual(er.dato,[0])
 assert.equal(er.omitidos.filter(x=>x.p[0][1]===11).length,4)
 assert.equal(d.moscasCa6.matrices[i].variantes[0].p,11)
 assert.equal(d.iheSinHakaua.matrices[i].porObjeto.ABCE.segmentos,95)
 assert.equal(d.interioresMetoro.matrices[i].pares.length,5)
 const e=d.ordenEscrito.matrices[i].grupos.filter(x=>x.cara==='v')
 assert.equal(e.length,4)
 for(const x of e)assert.deepEqual([x.orden,x.inverso],i?[29,15]:[33,11])
 const excl=Object.values(e[0].excluir)
 assert.equal(Math.min(...excl.map(([a,b])=>a-b)),i?10:12)
 const b=d.vecino087.matrices[i]
 assert.deepEqual(b.resumen.ambos,[5,5,3])
 assert.deepEqual(b.resumen.solo90,i?[52,49,1]:[61,57,1])
 assert.equal(b.marco.filter(x=>x[0][0]==='S').length,2)
 const v=d.voz087.matrices[i]
 assert.equal(v.casos.length,3)
 assert.equal(v.voz.length,1)
 assert.equal(v.grafia.length,1)
 assert.deepEqual(v.voz[0][4],[2,224])
 assert(!v.antes022.some(a=>a.referencia.some(b=>b.ui)))
}
const {lineas,resumen,sinEv7}=d.sentidoKeiti
assert.equal(lineas.length,83)
assert.deepEqual([resumen.Ev.orden,resumen.Ev.inverso,resumen.Ev.empate,resumen.Ev.d,resumen.Ev.i],[0,7,1,38,62])
assert.deepEqual([sinEv7.d,sinEv7.i],[33,52])
assert.equal(d.siluetasEv7.rejillas[0].mayores,0)
assert.equal(d.calcoSerie.rejillas[0].mayores,65)
assert.equal(d.siluetasEv7.sinExtremos.total,15)
assert(d.calcoSerie.rejillas.every(x=>x.base.d<0))
const interior=d.vecino087.cortes.filter(x=>x.bloque==='Ia04-06'&&x.antes==='interior')
assert.deepEqual(interior.map(x=>[x.c,x.aptos,x.solo,x.incluido]),[['ambos',3,3,3],['solo90',10,0,1]])
if(foto&&calco){
 for(const [sufijo,file] of [['Ev7',foto],['CalcoEv7',calco]]){
  const ps=path.join(__dirname,'medir'+sufijo+'.ps1')
  const datos=execFileSync('pwsh',['-NoProfile','-File',ps,'-Foto',file],{encoding:'utf8'})
  assert.deepEqual(JSON.parse(datos.replace(/^\uFEFF/,'')),require('./medidas'+sufijo+'.json'))
  console.log('OK extracción de medidas',sufijo)
 }
}
console.log('OK B210–B236 · 10 salidas y controles cruzados. Las fuentes lingüísticas requieren cotejo documental.')

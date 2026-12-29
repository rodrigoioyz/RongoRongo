'use strict'
const assert=require('node:assert/strict')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const programas=["cadenaEntre","vozEntre","anclasEntre","cortesEntre","giroEntre","dobleEntre","marcoEntre","ladoEntre","ciegoEntre","palabrasEntre","vageEntre"]
for(const programa of programas)execFileSync(process.execPath,[path.join(__dirname,programa+'.js'),'--verificar'],{stdio:'inherit'})
const leer=id=>require('./'+id+'Entre.json')
for(const d of leer('cadena').datos){
 assert.deepEqual(d.exactos.map(a=>a.id[0]).sort(),['A','H','P','Q'])
 assert.equal(d.cercanos.length+d.inversos.length+d.cruces.length,0)
}
const voz=leer('voz')
assert.equal(voz.n3,4055)
assert.deepEqual(voz.ternas.flatMap(t=>t.casos.map(a=>[a.id,a.inicio])),[['Aa2',83]])
assert.equal(leer('anclas').pruebas[0].eleccion,null)
for(const d of leer('cortes').datos)assert.equal(d.series.find(t=>t.u.join()==='11,7').todos[0],4)
for(const a of leer('giro').contraste){
 assert.equal(a.anclas.length,55)
 assert.equal(a.anclas.filter(t=>t.acierto).length,3)
 assert.deepEqual(a.anclas.filter(t=>!t.acierto&&t.v.length).map(t=>t.id),['Ab5'])
}
const doble=leer('doble')
assert.deepEqual(doble.escritos.map(t=>t.length),[1,1,0])
assert.deepEqual(doble.dichos,[{id:'Aa4',W:89,restan:0}])
for(const m of doble.lineas)assert.ok(m.filter(t=>t.misma.some(p=>p[2]<=2)).every(t=>t.id.startsWith('A')))
assert.deepEqual(leer('marco').datos.map(t=>t.inicios.filter(w=>w.hasta11!==null).length),[4,4,5])
for(const t of leer('lado').datos){
 assert.deepEqual([t.total,t.nOtras,t.nLados,t.controles.length,t.sinPar.length],[55,51,99,0,0])
 assert.deepEqual(t.casos.map(a=>[a.id,a.s[0].figura,a.s[0].lado,a.v[0].lado]),[['Aa4',99,1,1],['Aa7',522,1,1],['Cb12',99,-1,-1],['Cb13',522,-1,-1]])
}
for(const t of leer('ciego').datos){
 assert.deepEqual(t.todos,[48])
 assert.deepEqual(t.grupos.slice(0,2).map(g=>g.palabras),[[48],[48]])
 assert.deepEqual(t.opuestos,[])
}
const otras=leer('ciego').otras
assert.equal(otras.filter(t=>t.titulo).length,10)
assert.equal(otras.filter(t=>t.kuaDespues).length,0)
const p=leer('palabras')
assert.deepEqual([p.maTo.length,p.dobles.length,p.iheTau.length],[41,1,14])
const v=leer('vage')
assert.ok(v.apariciones.every(t=>t.voz.includes(194)))
assert.deepEqual(v.apariciones.filter(t=>t.id.startsWith('C')).map(t=>t.previo),['254','99','522f'])
assert.deepEqual(v.controles.filter(t=>!t.simple).map(t=>[t.muestra.length,...['persona','titulo','iri'].map(k=>t.muestra.filter(a=>a[k].length).length)]),[[10,5,0,0],[9,1,6,0],[19,1,13,1]])
console.log('OK B590 a B605, '+programas.length+' programas y controles cruzados')

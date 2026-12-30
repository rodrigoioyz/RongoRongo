'use strict'
const {inventario,formas,tabla}=require('./literal.cjs'),{total}=require('./perfiles.cjs')
const {datos}=require('./imagen.json'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const datosVisor=inventario.map(t=>{
 const img=datos.find(v=>v.forma===t.forma),p=total.find(v=>v.forma===t.forma)
 const por=Object.entries(tabla(formas.get(t.forma),v=>v.o)).sort().map(([o,n])=>o+' '+n).join(' · ')
 return [t.forma,t.n,t.piezas,t.nf,t.simples,t.primera,p?.estricto||0,img?.auc??null,+(!!img?.pasa),por]
})
const leer=f=>fs.readFileSync(__dirname+'/'+f,'utf8').replace(/\r\n/g,'\n')
if(process.argv.includes('--crear')){
 console.log(leer('plantilla.html').replace('__DATOS__',JSON.stringify(datosVisor)).trimEnd())
}else{
 const s=leer('visor.html'),js=s.match(/<script>([\s\S]*?)<\/script>/)[1]
 new vm.Script(js)
 assert.equal(s.trimEnd(),leer('plantilla.html').replace('__DATOS__',JSON.stringify(datosVisor)).trimEnd())
 const {buscar,extraer}=vm.runInNewContext(js.slice(0,js.indexOf('function fichas'))+js.slice(js.indexOf('function extraer'),js.indexOf("el('xml').onchange"))+';({buscar,extraer})')
 assert.equal(buscar('','','todas').length,1530);assert.equal(buscar('','','estilo').length,8)
 assert.equal(buscar('','','imagen').length,6);assert.equal(buscar('','','ambos').length,1)
 assert.equal(buscar('','','ambos')[0][0],'022f')
 assert.equal(buscar('022','C','imagen').length,1)
 const rastros=require('./trazos.json')
 for(const t of rastros.cobertura){
  const [o,g]=extraer(fs.readFileSync(require('node:path').join(process.argv[3],t.o+'.xml'),'utf8'))
  assert.equal(o,t.o);assert.equal(g.filter(t=>!t.code.startsWith('000')&&!t.code.startsWith('999')).length,t.aptas)
 }
 console.log('OK datos, filtros y extracción de las seis fuentes del visor')
}

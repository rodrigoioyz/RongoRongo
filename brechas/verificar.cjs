'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const datos=path.resolve(process.argv[2]||'.')
const jobs=[
 ['red','red tramos'],
 ['union','union resumenUnion casosUnion'],
 ['vecinas','vecinas sitiosF'],
 ['alternativas','alternativas balances alineaciones'],
 ['lengua/prueba','series cobertura parciales'],
 ['baston/pruebas','cadenas peces repeticiones contrastes'],
 ['calendario/noches','minimos'],
 ['familias','cuatro fuera restantes comparacion'],
 ['pectoral','flancos pectoral']
]
const archivo=p=>path.join(__dirname,p+'.tsv')
const lineas=p=>fs.readFileSync(archivo(p),'utf8').replace(/(\r?\n)+$/,'').split(/\r?\n/)
let tablas=0,registros=0
for(const [nombre,tablasDelPrograma] of jobs){
 execFileSync(process.execPath,[path.join(__dirname,nombre+'.cjs'),datos,'--verificar'],{stdio:['ignore','pipe','inherit']})
 const salidas=tablasDelPrograma.split(' ')
 for(const salida of salidas){
  const p=path.join(path.dirname(nombre),salida)
  const [head,...filas]=lineas(p)
  assert(filas.every(r=>r.split('\t').length===head.split('\t').length),p)
  tablas++;registros+=filas.length
 }
 console.log('OK',nombre,salidas.length)
}
assert.equal(tablas,24)
function objetos(p){
 const [head,...resto]=lineas(p)
 return resto.map(r=>Object.fromEntries(head.split('\t').map((k,i)=>[k,r.split('\t')[i]])))
}
const arr=objetos('rastro')
assert.equal(arr.length,104)
arr.forEach(({id,asunto,revision,ruta},i)=>{
 assert.equal(id,'B'+(619+i));assert(/^[0-9a-f]{40}$/.test(revision))
 assert(asunto&&ruta&&!ruta.includes('..'))
 assert(fs.existsSync(path.join(__dirname,'..',ruta)),ruta)
})
assert.deepEqual(objetos('resumenUnion').map(r=>[r.gana,r.supera]),[['3','0'],['3','0'],['3','0']])
assert.deepEqual(objetos('comparacion').map(r=>[r.tresFamilias,r.dosCompletos]),[['5','1'],['5','1'],['7','1']])
assert(objetos('cuatro').filter(r=>+r.todos101).every(r=>r.clave==='306-003-028-095'))
assert.equal(objetos('balances').reduce((s,t)=>s+(+t.total),0),843)
assert(objetos('alineaciones').every(r=>r.caminos===r.con007&&r.caminos===r.con670))
assert.equal(objetos('calendario/minimos').at(-1).minimo_circular,'31')
console.log('Verificados',tablas,'TSV,',registros,'filas de resultados y',arr.length,'entradas de rastro')

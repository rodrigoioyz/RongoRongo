'use strict'
// node segmentacion/cotejoBordes.cjs DATOS/I.csv [--detalle]
// Control editorial de las etiquetas. No lee ni genera predicciones.
// Solo usa el CSV y los pares impresos conservados por B31 para construir
// el mapa. Contrasta el resultado con B70 al final.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const baston=path.resolve(process.cwd(),'baston')
const lectura=p=>JSON.parse(fs.readFileSync(path.join(baston,p),'utf8'))
assert(process.argv[2],'Ejecutar desde la raíz del repositorio indicando la ruta del archivo I.csv')
const fuente=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(hash,'d7f90f96b34a4c10c53195837b3789cba8b41f4ce31ee41c0d530c5dd8760ce0')
const pares=lectura('barras076.json').pares
// Sin suplementos, sin letras ni 076. Los lados sin componentes visibles
// se conservan vacíos en la comparación de dos listas de marcas.
const clave=s=>(s.replace(/\([^)]*\)/g,'').replace(/\.{3,}/g,'_000_')
 .match(/\d+/g)||[]).map(Number).filter(n=>n!==76).join('.')
const par=(a,b)=>clave(a)+'/'+clave(b)
const limpio=s=>!/[?!()]|000/.test(s)
const resumen=[],bordes=[],disputas=[],comunes=[]
for(const row of fuente.trim().split('\n')){
 const [nombre,str]=row.split(','),id='I'+Number(nombre.slice(2)),campos=str.split('-')
 const impreso=pares[id].split(' ').filter(Boolean).map(s=>par(...s.split('/')))
 const marcas=[],grupos=[]
 let marca=null
 campos.forEach((s,i)=>{
  if(/^999/.test(s)){
   assert.equal(marca,null)
   marca=i+1
   s=s.replace(/^999[ht]?\.?/,'')
   if(!s)return
  }
  const izq=grupos.at(-1)
  if(marca){
   assert(izq)
   marcas.push({pos:marca,par:par(izq.s,s),k:i+1})
  }
  grupos.push({k:i+1,s,marca})
  marca=null
 })
 assert.equal(marca,null)
 // El máximo de coincidencias no puede superar la lista más corta.
 // Basta alcanzar esa cota con una solución única en cada renglón.
 assert(Math.abs(marcas.length-impreso.length)<=1)
 const csv=marcas.map(m=>m.par)
 const [larga,corta]=csv.length>=impreso.length?[csv,impreso]:[impreso,csv]
 let omitir=-1
 if(larga.length===corta.length)assert.deepEqual(larga,corta)
 else{
  const saltos=larga.flatMap((_,i)=>larga.filter((_,j)=>i!==j)
   .every((p,j)=>p===corta[j])?[i]:[])
  assert.equal(saltos.length,1)
  omitir=saltos[0]
 }
 const inciertos=new Set()
 if(csv.length>impreso.length){
  inciertos.add(marcas[omitir].k)
  disputas.push({id,fuente:'CSV',campo:marcas[omitir].pos,derechas:[...inciertos]})
 }
 if(impreso.length>csv.length){
  const centros=campos.flatMap((s,j)=>j&&j+1<campos.length&&
   par(campos[j-1],campos[j+1])===impreso[omitir]?[j+1]:[])
  assert.equal(centros.length,1)
  const k=centros[0]
  assert.equal(campos[k-1],'000!')
  inciertos.add(k);inciertos.add(k+1)
  disputas.push({id,fuente:'impreso',campo:k,derechas:[...inciertos]})
 }
 for(const [i,m] of marcas.entries())if(!inciertos.has(m.k)){
  const impresoN=i+1+(omitir>=0&&i>=omitir?(csv.length<impreso.length?1:-1):0)
  comunes.push([id,m.pos,impresoN].join('#'))
 }
 const fila=grupos.slice(1).map((g,i)=>{
  const h=grupos[i]
  const estado=inciertos.has(g.k)?'duda':g.marca?'comun':'sin'
  const legible=limpio(h.s)&&limpio(g.s)
  return {id,izquierda:h.k,derecha:g.k,estado,legible,
   quedanDos:legible&&Boolean(clave(h.s)&&clave(g.s))}
 })
 bordes.push(...fila)
 resumen.push({id,campos:campos.length,grupos:grupos.length,
  bordes:fila.length,comunes:fila.filter(b=>b.estado==='comun').length})
}
const b70=lectura('conciliarBarras.json')
assert.equal(hash,b70.sha256)
assert.deepEqual(comunes.sort(),b70.coincidencias.map(r=>[r.id,r.pos,r.impreso].join('#')).sort())
const cuenta=a=>Object.fromEntries(['comun','sin','duda'].map(x=>[x,a.filter(r=>r.estado===x).length]))
const todos=cuenta(bordes),legibles=cuenta(bordes.filter(r=>r.legible)),visibles=cuenta(bordes.filter(r=>r.quedanDos))
assert.equal(bordes.length,1635)
assert.deepEqual(todos,{comun:96,sin:1534,duda:5})
assert.deepEqual(legibles,{comun:77,sin:1292,duda:1})
assert.deepEqual(visibles,{comun:73,sin:1224,duda:1})
if(require.main===module)console.log(JSON.stringify({hash,todos,legibles,visibles,disputas,resumen,
 ...(process.argv.includes('--detalle')?{bordes}:{})},null,2))
module.exports={bordes,fuente,disputas,hash}

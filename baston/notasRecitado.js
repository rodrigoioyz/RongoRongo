// B332–B333 · node baston/notasRecitado.js [--verificar]
// No modifica el archivo fuente ni la numeración W. Si se elige una de las
// capas, cada fila retiene la dirección original y la de lectura consecutiva.
'use strict'
const fs=require('node:fs'), assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const cambios=[
 // Primer y último índice a retirar, ambos incluidos, desde uno.
 ['Bv4',56,1,40,'nota',178,[293,294,295,296,297,298,299,300,301,302,303,296,140,304,305,306,307,308,309,310,311,300,312,313,314,288,315,316,317,318,319,320,321,304,322,323,324,325,300,326]],
 ['Br4',34,4,10,'alternativa',175,[7,16,1,138,139,116,16,133,140,141]],
 ['Br4',29,8,10,'tachado',174,[7,21,129,95,28,130,87,131,16,132,21,129,95,28,133,134,7,135]],
 ['Bv8',42,1,6,'tachado',180,[131,16,190,72,3,178]],
 ['Bv12',22,4,5,'tachado',181,[20,21,55,131,227,72]],
 ['Cb4',14,1,7,'tachado',191,[640,40,39,5,3,66,189]]
].map(([id,w,desde,hasta,tipo,pagina,original])=>({id,w,desde,hasta,tipo,pagina,original}))
function capa(o,modo='principal'){
 assert.ok(['original','sinNota','principal'].includes(modo))
 for(const t of cambios)assert.deepEqual(o.find(f=>f[0]===t.id)[1][t.w-1],t.original)
 return o.map(([id,w,g])=>{
  const filas=w.flatMap((s,i)=>{
   const t=cambios.find(t=>t.id===id&&t.w===i+1&&(modo==='principal'||modo==='sinNota'&&t.tipo==='nota'))
   const voz=t?s.filter((_,j)=>j+1<t.desde||j+1>t.hasta):s.slice()
   return voz.length?[{W:i+1,voz}]:[]
  })
  return {id,g,filas:filas.map((r,j)=>({...r,lectura:j+1}))}
 })
}
function resumen(o,modo){
 const filas=capa(o,modo)
 const w=filas.flatMap(t=>t.filas.map(r=>r.voz))
 const v=new Set(w.flat())
 const codigos=[...new Set(o.flatMap(t=>t[1].flat()))].filter(c=>!v.has(c)).sort((a,b)=>a-b)
 const palabras=[6,70,121,227,234,288].map(c=>{
  const f=filas.filter(t=>t.filas.some(r=>r.voz.includes(c)))
  return {c,n:w.flat().filter(k=>k===c).length,segmentos:w.filter(s=>s.includes(c)).length,lineas:f.length}
 })
 const proyecciones=filas.flatMap(({id,g,filas:f},i)=>{
  const a=o[i][1].length,b=f.length
  if(a===b)return []
  const cruces=g.flatMap((grupo,j)=>{
   const p=n=>1+Math.floor((j+.5)*n/g.length)
   const antes=p(a),nuevo=p(b),original=f[nuevo-1].W
   return antes===original?[]:[{G:j+1,grupo,antes,nuevo,original}]
  })
  return [{id,a,b,grupos:g.length,n:cruces.length,cruces}]
 })
 return {modo,lineas:filas.length,segmentos:w.length,tokens:w.flat().length,tipos:v.size,codigos,palabras,proyecciones}
}
module.exports={capa}
if(require.main===module){
 const capas=O.map(o=>['original','sinNota','principal'].map(m=>resumen(o,m)))
 const datos={hashM,cambios,capas}
 if(process.argv.includes('--verificar')){
  assert.deepEqual(datos,require('./notasRecitado.json'))
  console.log('OK notasRecitado')
 }else if(process.argv.includes('--exportar')){
  console.log(JSON.stringify(O.map(o=>capa(o))))
 }else console.log(JSON.stringify(datos))
}

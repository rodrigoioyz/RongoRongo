// B79. Node 18+. I.csv I_stanzas.txt Barthel_I.png [carpeta_PGM]
'use strict'
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const assert=require('node:assert/strict'),run=require('node:child_process').execFileSync
const [csv,txt,calco,pgm]=process.argv.slice(2)
assert(csv&&txt&&calco,'Se necesitan I.csv I_stanzas.txt Barthel_I.png [carpeta_PGM]')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bastonB79-'))
function probar(nombre,...args){
 run(process.execPath,[path.join(__dirname,nombre+'.js'),...args,'--verificar'])
 console.log('OK',nombre)
}
try{
 probar('conciliarBarras',csv)
 if(pgm)probar('controlBarrasI',calco,pgm,dir)
 else probar('controlBarrasI',calco)
 probar('concordarEntradas',csv,txt)
 probar('pasajeI',csv,txt)
 probar('controles006',calco,dir)
 probar('doble048',calco,dir)
 const imgs=fs.readdirSync(dir)
 assert.equal(imgs.length,pgm?16:7)
 for(const img of imgs){
  const a=fs.readFileSync(path.join(dir,img))
  const b=fs.readFileSync(path.join(__dirname,'marcas',img))
  // La compresión deflate de Node varía según la versión de zlib.
  // Los PNG de estos programas tienen un único IDAT y filtro cero.
  const datos=p=>{
   assert.equal(p.toString('ascii',37,41),'IDAT')
   return require('node:zlib').inflateSync(p.subarray(41,41+p.readUInt32BE(33)))
  }
  assert(a.subarray(0,33).equals(b.subarray(0,33)),img)
  assert(datos(a).equals(datos(b)),img)
 }
 console.log('OK',imgs.length,'imágenes. Las interpretaciones son manuales.')
}finally{
 for(const img of fs.readdirSync(dir))fs.unlinkSync(path.join(dir,img))
 fs.rmdirSync(dir)
}
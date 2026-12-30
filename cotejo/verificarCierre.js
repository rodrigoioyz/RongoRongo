'use strict'
// B470. Verifica lo publicado. No extrae archivos de Internet ni modifica los datos.
const assert=require('node:assert/strict')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const franjas=require('./trazoCierre.json')
assert.equal(franjas.length,8)
for(const t of franjas){
 const [a,b]=t.x,[y,z]=t.y,[w,h]=t.dim
 assert.ok(0<=a&&a<=t.corte&&t.corte<b&&b<w&&0<=y&&y<z&&z<h)
 assert.equal(t.rojo.length,b-a+1)
 assert.ok(t.rojo.every(k=>Number.isInteger(k)&&k>=0&&k<=255))
 const calculo=[96,128,160,192,224].map(umbral=>{
  const oscuros=t.rojo.flatMap((x,j)=>x<umbral?[a+j]:[])
  const fin=Math.max(...oscuros.filter(x=>x<=t.corte))
  const inicio=Math.min(...oscuros.filter(x=>x>t.corte))
  assert.ok(Number.isFinite(fin)&&Number.isFinite(inicio))
  return {umbral,fin,inicio,libres:inicio-fin-1}
 })
 assert.deepEqual(calculo,t.datos,t.id)
}
console.log('OK trazoCierre (8 perfiles, 40 medidas)')
const base=process.argv[2]&&process.argv[2]!=='--perfiles'?path.resolve(process.argv[2]):null
if(process.argv[2]!=='--perfiles'){
 if(!base)throw Error('Indique el directorio con tablets.json o use --perfiles')
 for(const f of ['vozCierre','variantesCierre','espejoCierre','diezCierre','fraseCierre','barrasCierre','niuCierre'])
  execFileSync(process.execPath,[path.join(__dirname,f+'.js'),base,'--verificar'],{stdio:'inherit'})
}

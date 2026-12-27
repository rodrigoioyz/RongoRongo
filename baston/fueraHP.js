// B63. node baston/fueraHP.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}


function medir(ed){
 const contactos=[],marcas=[],signos=[47,48,49],fines=[17,19,21,102]
 const lineas=ed.filter(([l])=>!'ABCEHPQ'.includes(l[0]))
 const familias=[...new Set(lineas.map(([l])=>'GK'.includes(l[0])?'GK':l[0]))].sort()
 for(const [l,G] of lineas){
  const f='GK'.includes(l[0])?'GK':l[0]
  // Un grupo ilegible ocupa una posición opaca, nunca se salta.
  const serie=G.flatMap((g,i)=>(leg(g)?g:[null]).map((x,j)=>({x,g:i+1,p:j+1})))
  for(const [i,a] of serie.entries()){
   const b=serie[i+1], c=serie[i+2]
   if(signos.includes(a.x)&&b?.x!=null){
    contactos.push([f,l,a.g,a.p,a.x,b.x,a.g===b.g?'interno':'entre'])
   }
   if(a.x===11&&b?.x===10){
    marcas.push({f,l,grupos:[a.g,b.g,c?.g??null],inicio:a.p,continuacion:c?.x??null,estado:c?(c.x==null?'duda':'legible'):'borde',contexto:G.slice(a.g-1,c?.g??b.g).map(txt)})
   }
  }
 }
 const tabla=['entre','interno'].flatMap(modo=>signos.map(x=>{
  const a=contactos.filter(d=>d[4]===x&&d[6]===modo)
  const conteo=fines.map(y=>a.filter(d=>d[5]===y).length)
  const porFamilia=familias.map(f=>[f,[...new Set(a.filter(d=>d[0]===f&&fines.slice(0,3).includes(d[5])).map(d=>d[5]))].sort()])
  return {modo,x,n:a.length,conteo,porFamilia}
 }))
 assert.equal(tabla.reduce((s,r)=>s+r.n,0),contactos.length)
 return {familias,fines,tabla,marcas,campos:['familia','línea','grupo','componente','origen','destino','contacto'],contactos}
}
const [D1,D2]=M.map(medir)
emitir('fueraHP.json',{sha256,D1,D2})
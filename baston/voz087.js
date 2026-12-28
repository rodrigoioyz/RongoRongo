// B235 · node baston/voz087.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const un=(g,n)=>g?.length===1&&g[0]===n
function prueba(o){
 const grafia=[],voz=[],casos=[],menciones=[],antes022=[]
 for(const [id,W,G] of o){
  const ui=[],referencia=[]
  W.forEach((w,i)=>{
   if(w.some((x,k)=>x===66&&w[k+1]===189)&&W[i+1]?.includes(209))
    voz.push([id,i+1,w,W[i+1],W[i+2]??null,W[i+3]??null])
   if(w.includes(224)){ui.push(i+1);menciones.push([id,i+1,w])}
   if(w.includes(77)||w.includes(176))referencia.push({w:i+1,anterior:W[i-1]??null,ui:!!W[i-1]?.includes(224)})
  })
  G.forEach((g,i)=>{
   if(un(g,5)&&un(G[i+1],60))grafia.push([id,i+1,g,G[i+1],G[i+2]??null,G[i+3]??null])
   if(un(g,87)){
    casos.push({id,k:i+1,previa:G[i-1],siguiente:G[i+1],ui})
    if(un(G[i+1],22))antes022.push({id,k:i+1,referencia})
   }
  })
 }
 return {grafia,voz,casos,menciones,antes022}
}
salida('voz087',{hashM,matrices:O.map(prueba)})
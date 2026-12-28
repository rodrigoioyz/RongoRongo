// B191. node baston/continuacionHPQ.js I.csv [--verificar]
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
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])



function localizar(E){
 const casos=[]
 for(const [id,G] of E){
  const a=G.flatMap((g,i)=>g.map((v,j)=>({v,k:i+1,j:j+1})))
  const z=a.map(t=>t.v)
  for(let b=0;b+6<z.length;b++){
   const suf=z.slice(b,b+7),[p,q,r,s,t,u,v]=suf
   if(p!==66||r!==66||![48,49].includes(s)||t!==66||u!==1||v!==66)continue
   const extra=z[b-1]===711,ilegible=q===0&&extra
   if(q!==3&&!ilegible)continue
   const i=b-1-Number(extra)
   casos.push({id,inicio:a[b],suf,anteriorInmediato:a[b-1]??null,extra,ilegible,
      antes:z.slice(Math.max(0,i-4),Math.max(0,i)),oculto:a[i]??null,
      grupo:G[(a[i]?.k??0)-1]??null,despues:z.slice(b+7,b+12)})
  }
 }
 return {lineas:E.length,estrictos:casos.filter(t=>!t.ilegible).length,casos}
}
salida('continuacionHPQ',{hashM,matrices:M.map(localizar)})

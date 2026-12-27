// B96. node baston/br8Centro.js [--verificar]
// B51. node baston/competencia.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}

const dic=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8').match(/const dic=(\{[^\n]+\})/)[1])

assert.equal(dic[47],'maitaki')
assert.equal(dic[200],'honu')
function corte(ed){
 const todas=[]
 for(const [l,w,g]of ed)for(let i=1;i+1<g.length;i++){
  if(g.slice(i-1,i+2).map(txt).join('-')!=='280-002-280')continue
  const W=1+Math.floor((2*i+1)*w.length/(2*g.length))
  todas.push({l,G:i+1,W,g:g.slice(Math.max(0,i-3),i+4).map(txt),w:w.slice(Math.max(0,W-4),W+3)})
 }
 const [,w,g]=ed.find(x=>x[0]==='Br8')
 const recorte=g.slice(0,8).map(txt)
 const prediccion={orden:recorte.slice(0,3).join('-')==='280-002-280',
  W1:w[0].includes(200),W2:w[1].includes(47),W3:w[2].includes(200)}
 return {lineas:ed.length,todas,nG:g.length,nW:w.length,recorte,oral:w.slice(0,8),otrosMaitaki:w.flatMap((t,i)=>t.includes(47)?[i+1]:[]),prediccion}
}
emitir('br8Centro.json',{sha256,D1:corte(O[0]),D2:corte(O[1])})

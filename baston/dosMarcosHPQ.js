// B196. node baston/dosMarcosHPQ.js tablets.json [--verificar]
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

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(require('node:crypto').createHash('sha256').update(raw).digest('hex'),'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c')
const r=Object.values(JSON.parse(raw)).flatMap(Object.entries).map(([id,s])=>[id,s.replace(/\*$/,'').split('-')])
const norm=g=>typeof g==='string'?(/^\d+[a-zA-Z]*$/.test(g)?parseInt(g):null):g?.length===1?g[0]:null
function scan(E){
 const anterior=[],posterior=[],largo=[],todos=[]
 for(const [id,G] of E){
  const N=G.map(norm)
  for(let i=0;i<G.length;i++){
   const val=(k,n)=>N[i+k]===n
   const iz=[431,200,276].every((n,j)=>val(j-5,n))
   const de=[214,2,203,27].every((n,j)=>val(j-4,n))&&val(1,545)
   const x=N[i-1]
   const marco=x>0&&x!==999&&val(1,x)
   const ext=marco&&val(-2,1)&&val(-3,x)&&val(-4,20)&&val(-5,x)&&val(-6,20)&&val(2,20)
   const centro=G[i],v=typeof centro==='string'?(centro.match(/\d+/g)||[]).map(Number):centro
   const t={id,k:i+1,antes:G.slice(Math.max(i-6,0),i),centro,despues:G.slice(i+1,i+5),marco}
   if(iz)anterior.push(t)
   if(de)posterior.push(t)
   if(ext)largo.push(t)
   if(marco&&v.some(n=>n===90||n===95))todos.push(t)
  }
 }
 return {anterior,posterior,largo,todos}
}
const matrices=M.map(scan),literal=scan(r)
salida('dosMarcosHPQ',{hashM,matrices,literal})

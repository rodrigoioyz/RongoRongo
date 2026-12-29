// B220–B221 · node baston/moscasCa6.js [--verificar]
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

const pos=(a,f)=>a.flatMap((x,i)=>f(x)?i+1:[])
function medir(e){
 const formas=[],voz=[],otros=[],con280=[],menciones=[]
 for(const [id,W,G] of e){
  const moscas=pos(W,v=>v.includes(674))
  if(moscas.length)menciones.push({id,moscas})
  const sitios=pos(G,g=>g.length===1&&g[0]===600)
  const aves=pos(W,v=>v.includes(40))
  const manoTierra=pos(W,v=>v.includes(6)&&v.includes(70))
  for(const i of sitios)if(G[i+2]?.join('.')==='1.6')formas.push({id,i,grupos:G.slice(i-1,i+3)})
  for(const p of aves)if(manoTierra.includes(p+3))voz.push({id,p,voz:W.slice(p-1,p+3)})
  const x=pos(G,g=>g.includes(773))
  if(x.length)otros.push({id,x,casos:x.map(g=>G[g-1]),moscas})
  const y=pos(G,g=>g.join('.')==='280')
  if(y.length)con280.push({id,y,moscas,normalizada:id==='Er9'?[11]:moscas})
 }
 const [,W,G]=e.find(t=>t[0]==='Ca6')
 const variantes=[]
 for(const i of pos(G,g=>g.join('.')==='600'))for(const j of pos(G,g=>g.join('.')==='1.6')){
  if(i>=j)continue
  for(const p of pos(W,w=>w.includes(40)))for(const q of pos(W,w=>w.includes(6)&&w.includes(70))){
   if(p<q)variantes.push({i,j,p,q,desvio:q-p-(j-i)})
  }
 }
 const {i,j,p,q}=variantes.find(z=>z.desvio===0)
 assert.equal(j-i,3)
 const saltos=[]
 for(const faltaG of [i+1,i+2])for(const faltaW of [p+1,p+2])saltos.push({sinG:faltaG,sinW:faltaW,g:2*i+3-faltaG,w:2*p+3-faltaW})
 return {formas,voz,otros,con280,menciones,variantes,saltos}
}
salida('moscasCa6',{hashM,matrices:O.map(medir)})

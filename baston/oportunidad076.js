// B179. node baston/oportunidad076.js I.csv [--verificar]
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


const pos=(arr,f)=>arr.flatMap((v,i)=>f(v,i)?[i+1]:[])
const fin=g=>g.length>1&&!g.includes(0)&&g.at(-1)===76
function medir(ed){
 const datos=[],paralelos=[]
 for(const [id,W,G] of ed){
  const h=pos(W,w=>w.includes(85)),g=pos(G,fin),m=G.length
  for(const i of h)if(['20.21.85.72','74.85.72'].includes(W[i-1].join('.')))paralelos.push({id,i,frase:W[i-1],anterior:W[i-2]})
  if(id==='Aa8'||!h.length||!g.length)continue
  const centros=h.map(i=>1+Math.floor((i-.5)*m/W.length))
  const radios=[0,1].map(d=>{
   const aciertos=Array.from({length:m},(_,r)=>centros.filter(c=>g.some(j=>Math.abs(c-((j-1+r)%m+1))<=d)).length)
   const ceros=aciertos.filter(n=>n===0).length
   return {d,aciertos,ceros,p0:ceros/m}
  })
  const refs=id==='Bv5'?[[2,47],[6,70],[63,87]]:[[9,4],[380,635]]
  const bordes=refs.map(([signo,voz])=>{
   const graf=pos(G,v=>v.includes(signo)),oral=pos(W,v=>v.includes(voz))
   return {signo,voz,palabra:dic[voz],graf,oral,
    separa:graf.length>0&&oral.some(w=>w>h.at(-1))&&Math.max(...graf)<Math.min(...g)}
  })
  datos.push({id,n:W.length,m,h,g,centros,radios,bordes})
 }
 const p0=[0,1].map(d=>datos.reduce((p,t)=>p*t.radios[d].p0,1))
 return {datos,paralelos,p0}
}
salida('oportunidad076',{hashM,matrices:O.map(medir)})

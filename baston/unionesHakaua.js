// B190. node baston/unionesHakaua.js I.csv [--verificar]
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


const excluir=new Set(['Aa2','Ab5','Cb4','Bv3','Ab6','Bb3'])
const ver=g=>g&&g.length>0&&g.every(z=>z>0&&z!==999)
const objetivo=z=>z===90||z===95

function medir(E){
 const formas={},con21=[]
 for(const [id,G] of E){
  if(excluir.has(id))continue
  G.forEach((g,i)=>{
   if(g.length<2||!ver(g))return
   g.forEach((n,j)=>{
    if(!objetivo(n))return
    const clave=g.map((s,k)=>k===j?'X':s).join('.')
    const t={id,k:i+1,j:j+1,n,grupo:g,iz:G.slice(Math.max(0,i-3),i),de:G.slice(i+1,i+4)}
    ;((formas[clave]??={90:[],95:[]})[n]).push(t)
    if(g.includes(21))con21.push(t)
   })
  })
 }
 const mixtas=Object.keys(formas).filter(k=>formas[k][90].length&&formas[k][95].length).sort()
 return {mixtas,con21,formas}
}
const original=fs.readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).flatMap(l=>{
 const [id,s]=l.split(',')
 return s.split('-').flatMap((t,k)=>/095|021.*090|090.*021/.test(t)?[{id,k:k+1,t}]:[])
})
salida('unionesHakaua',{hashM,original,matrices:M.map(medir)})

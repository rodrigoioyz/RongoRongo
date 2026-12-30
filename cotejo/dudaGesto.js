'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B528. Fijar cada sitio por dos vecinos a cada lado antes de leer la letra central.
const T=Object.assign({},...Object.values(JSON.parse(require('./base.js').leer('tablets.json'))))
const lugares=[
 ['inicio',['Hr1','Pr1','Qr1'],[200,48,755,3]],
 ['dos450',['Hv7','Pv9'],[1,290,450,450]],
 ['inverso1',['Hr1','Pr1'],[6,74,4,64]],
 ['inverso2',['Hr3','Qr2'],[220,5,711,69]]
]
function medir([nombre,ids,extremos]){
 return {nombre,extremos,datos:ids.map(id=>{
  const v=T[id].replace(/\*$/,'').split('-').flatMap((g,j)=>g.split(/[.:;']/).map((s,k)=>({s,G:j+1,K:k+1})))
  const numeros=v.map(t=>parseInt(t.s,10))
  const candidatos=[]
  for(let i=2;i<v.length-2;i++){
   if(![-2,-1,1,2].every((n,j)=>numeros[i+n]===extremos[j]))continue
   const sitio=v[i],flancos=v.slice(i-2,i+3).map(t=>t.s)
   candidatos.push({sitio,flancos,duda:flancos.some(s=>/[?!]/.test(s))})
  }
  return {id,candidatos}
 })}
}
salida('dudaGesto',lugares.map(medir))

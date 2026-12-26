// B13. node baston/vuelta726.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
function retornos(ed){
  let ternas=0,conCambio=0,cortas=0,ambosFamilia=0
  const casos=[]
  const familia=g=>g.length===1&&g[0]>=530&&g[0]<=539
  for(const [l,G] of ed){
    let a=null,b=null
    for(const [c,t] of G.entries()){
      if(!leg(t)||texto(t)==='076'){a=b=null;continue}
      if(!inicio(t))continue
      if(a!==null){
        ternas++
        if(texto(G[a])!==texto(G[b])){
          conCambio++
          const corta=b-a===2&&c-b===2
          if(corta)cortas++
          if(corta&&familia(G[a+1])&&familia(G[b+1]))ambosFamilia++
          if(texto(G[a])===texto(t)){
            casos.push({l,g:a+1,h:b+1,k:c+1,grupos:G.slice(a,c+1).map(texto),corta,
              iguales:corta&&texto(G[a+1])===texto(G[b+1]),familia:corta&&familia(G[a+1])&&familia(G[b+1])})
          }
        }
      }
      a=b;b=c
    }
  }
  return {ternas,conCambio,cortas,ambosFamilia,retornos:casos.length,cortos:casos.filter(o=>o.corta).length,casos}
}
const salida={sha256,D1:retornos(M[0]),D2:retornos(M[1])}

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'vuelta726.json'),'utf8')))
  console.log('B13 · vuelta726 verificado')
}else console.log(JSON.stringify(salida,null,2))

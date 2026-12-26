// B17. node baston/orden522.js [--verificar]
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
function analizar(ed){
  const resto=ed.filter(([l])=>!['A','I'].includes(l[0]))
  const test={X:g=>texto(g)==='522',Y:g=>texto(g)==='002',Z:g=>g[0]>=530&&g[0]<=539}
  const legible=g=>leg(g)&&texto(g)!=='076'
  function buscar(patron){
    const casos=[]
    for(const [l,G] of resto){
      function buscarDesde(i,actual){
        if(!legible(G[i])||!test[patron[actual.length]](G[i]))return
        const indices=[...actual,i+1]
        if(indices.length===patron.length){
          casos.push({l,indices,grupos:G.slice(indices[0]-1,i+1).map(texto)})
          return
        }
        buscarDesde(i+1,indices)
        if(legible(G[i+1]))buscarDesde(i+2,indices)
      }
      for(let i=0;i<G.length;i++)buscarDesde(i,[])
    }
    return {n:casos.length,casos}
  }
  const ordenes=['X','Y','Z','XY','YX','YZ','ZY','XYZ','ZYX']
  return {lineas:resto.length,piezas:[...new Set(resto.map(([l])=>l[0]))].sort(),
    ordenes:Object.fromEntries(ordenes.map(p=>[p,buscar(p)]))}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'orden522.json'),'utf8')))
  console.log('B17 · orden522 verificado')
}else console.log(JSON.stringify(salida,null,2))

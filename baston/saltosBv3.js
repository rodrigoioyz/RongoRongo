// B188. node baston/saltosBv3.js I.csv [--verificar]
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


function medir(ed,e){
 const [,W,G]=ed.find(t=>t[0]==='Bv3')
 const [,V,C]=ed.find(t=>t[0]==='Cb4')
 const x=e?26:28
 assert.deepEqual(G.slice(x-1,x+5),[[22],[95],[44],[166],[68],[22]])
 assert.deepEqual(W[30],W[35])
 assert.deepEqual(W[31],[83,3,280])
 assert.deepEqual(W[22],[83,3,227])
 assert.deepEqual([V[3],V[6]],[[3,280],[3,227]])
 const comparar=(id,g,w,primero)=>{
  const gr=[0,1,2,3],opciones=[]
  for(const saltar of gr){
   const otros=gr.filter(n=>n!==saltar)
   for(const fuera of gr){
    const t=gr.filter(k=>k!==fuera)
    opciones.push({tipo:'unaDeCada',saltar,fuera,p:otros.map((j,k)=>[j,t[k]])})
   }
   for(const doble of otros){
    let i=0
    const p=otros.flatMap(j=>j===doble?[[j,i++],[j,i++]]:[[j,i++]])
    opciones.push({tipo:'doble',saltar,doble,p})
   }
  }
  const resultados=opciones.map(t=>{
   const sitio=t.p.find(([j,k])=>k===0)?.[0]
   return {...t,primero:typeof sitio==='number'?g[sitio]:null,puesto:typeof sitio==='number'?primero+sitio:null}
  })
  const censo={}
  for(const t of resultados){
   const c=censo[t.tipo]??={},s=t.primero?.join('.')||'sin'
   c[s]=(c[s]||0)+1
  }
  return {id,g,w,resultados,censo}
 }
 const b=comparar('Bv3',G.slice(x,x+4),W.slice(31,35),x+1)
 const c=comparar('Cb4',C.slice(2,6),V.slice(3,7),3)
 // Alcance extremo si se conservan las tres lunas de Bv3 y el par henua, rei de Cb4.
 // Permite saltos arbitrarios en ambos lados, sin fundir dos posiciones con un ancla.
 const rango=(a,i,j)=>a.slice(i,j-1)
 const rangos={Bv3:{ua:rango(G,e?17:19,x),hakaua:rango(G,x,x+5)},
  Cb4:{hakaua:rango(C,2,4),ua:rango(C,5,7)}}
 return {b,c,rangos}
}
salida('saltosBv3',{hashM,matrices:O.map(medir)})
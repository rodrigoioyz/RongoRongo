// B181. node baston/paraleloBv9.js I.csv [--verificar]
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


const eq=(g,s)=>g?.join('.')===s
function calcular(W,g,modo){
 const n=g.length-1
 const anclas=new Map([[0,4],[1,6],[n-2,4],[n-1,6]])
 if(modo==='tres')anclas.delete(n-1)
 const tope=modo==='tres'?n-1:n
 const pares=new Map(),tuplas=new Set()
 let total=0
 const j=g.findIndex(t=>eq(t,'522'))
 function paso(i,w,v,anot,usado){
  if(i===tope){
   if(modo==='omitir'&&!usado)return
   total++
   tuplas.add(anot.join('-'))
   const cubre=v[j]||[],key=cubre.join('-')
   if(!pares.has(key))pares.set(key,{cubre,ejemplo:v,n:0,ariki:cubre.some(k=>W[k-1].includes(48)),hanau:cubre.some(k=>W[k-1].includes(85))})
   pares.get(key).n++
   return
  }
  if(modo==='omitir'&&!usado&&!anclas.has(i))paso(i+1,w,[...v,[]],anot,true)
  for(let m=1;m<=3&&w+m<=W.length;m++){
   const tramo=Array.from({length:m},(_,k)=>w+k+1)
   const posibles=anclas.has(i)?tramo.filter(t=>W[t-1].includes(anclas.get(i))):[0]
   for(const marca of posibles)paso(i+1,w+m,[...v,tramo],marca?[...anot,marca]:anot,usado)
  }
 }
 for(let i=0;i<W.length;i++)paso(0,i,[],[],false)
 const casos=Array.from(pares.values()),cuenta=k=>casos.reduce((s,t)=>s+(t[k]?t.n:0),0)
 return {total,tuplas:Array.from(tuplas),casos,ariki:cuenta('ariki'),hanau:cuenta('hanau')}
}
function medir(ed){
 const lugares=[]
 for(const [id,W,G] of ed)for(let i=0;i<G.length;i++){
  if(!eq(G[i],'45.9.37')||!eq(G[i+1],'10.1'))continue
  for(let k=1;k<=3;k++){
   const j=i+k+2
   if(G[j]?.at(-1)!==9||!eq(G[j+1],'260.1')||!eq(G[j+2],'4.711'))continue
   const g=G.slice(i,j+3)
   lugares.push({id,desde:i+1,g,anclas:W.flatMap((v,t)=>v.includes(4)||v.includes(6)?[[t+1,v]]:[]),
    completo:calcular(W,g,'completo'),omitir:calcular(W,g,'omitir'),tres:calcular(W,g,'tres')})
  }
 }
 return lugares
}
salida('paraleloBv9',{hashM,matrices:O.map(medir)})

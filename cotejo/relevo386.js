'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B514. Dejar libre el centro y exigir los dos vecinos a distancia 2.
// Las ventanas se eligieron inspeccionando Br7 y Aa6. No es una reserva ciega.
function ventanas(xs,a,b){
 return xs.flatMap((s,i)=>s.includes(a)&&xs[i+2]?.includes(b)?[i]:[])
}
function medir(o){
 const L=capa(o)
 const marcos=[[1,8,6,174],[420,246,40,93]].map(([x,y,a,b])=>{
  const G=[],W=[],cruces=[],controles=[]
  for(const {id,g,filas:f} of L){
   const v=f.map(t=>t.voz),p=ventanas(g,x,y),q=ventanas(v,a,b)
   for(const i of p)G.push([id,i+1])
   for(const j of q)W.push([id,f[j].W])
   for(const i of p)for(const j of q)cruces.push({id,G:i+1,W:f[j].W,
    g:g.slice(i,i+3),voz:f.slice(j,j+3),antesG:g.slice(Math.max(0,i-2),i),antesW:f.slice(Math.max(0,j-2),j)})
   if(x===420&&id!=='Aa6')for(const [i,s] of g.entries())if(s.length===1&&[420,246].includes(s[0])){
    const k=(i+.5)*f.length/g.length-.5, palabra=s[0]===420?40:93
    const menciones=f.filter(t=>t.voz.includes(palabra)).map(t=>t.W)
    const cerca=f.filter((t,j)=>Math.abs(j-Math.round(k))<=2&&t.voz.includes(palabra)).map(t=>t.W)
    controles.push({id,G:i+1,s,centro:f[Math.round(k)].W,palabra,menciones,cerca})
   }
  }
  return {x,y,a,b,G,W,cruces,controles}
 })
 const rutu=[],signo=[]
 for(const {id,g,filas:f} of L){
  if(g.some(t=>t.includes(386)))signo.push(id)
  for(const t of f)if(t.voz.includes(408)||t.voz.includes(421))rutu.push({id,...t})
 }
 return {marcos,rutu,signo,ambos:rutu.filter(t=>signo.includes(t.id))}
}
salida('relevo386',{hash,datos:O.map(medir)})

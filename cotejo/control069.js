'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B564. Buscar pruebas contrarias en las dos direcciones.
// Las ventanas proporcionales no reemplazan el orden local de B563.
const contiene=(v,ids)=>v.some((x,i)=>ids.every((z,k)=>v[i+k]===z))
function evaluar(o){
 const L=capa(o),todas=[],contraria=[]
 for(const {id,g,filas:f} of L){
  const G=g.flatMap((t,i)=>t.includes(69)?[i]:[])
  for(let i of G){
   const j=Math.floor((i+.5)*f.length/g.length)
   const dist=a=>f.map((w,n)=>contiene(w.voz,a)?Math.abs(n-j):Infinity).reduce((a,b)=>Math.min(a,b),Infinity)
   const d=a=>Number.isFinite(dist(a))?dist(a):null
   todas.push({id,G:i+1,grupo:g[i],solo:g[i].length===1,W:f[j].W,centro:f[j].voz,
    kuaPuo:d([16,196]),puo:d([196]),poo:d([645]),pouo:d([287])})
  }
  f.forEach((w,j)=>{
   if(!contiene(w.voz,[16,196]))return
   const centro=Math.floor((j+.5)*g.length/f.length)
   contraria.push({id,W:w.W,voz:w.voz,G:centro+1,grupo:g[centro],otras69:G.map(i=>1+i)})
  })
 }
 function resumen(a){
  return {n:a.length,solos:a.filter(p=>p.solo).length,con069:a.map(p=>p.id+' G'+p.G),
   distancias:[0,1,2].map(r=>({r,frecuencias:Object.fromEntries(['kuaPuo','puo','poo','pouo'].map(k=>
    [k,a.filter(t=>t[k]!==null&&t[k]<=r).length]))}))}
 }
 const resto=todas.filter(p=>!['Ca9','Cb9'].includes(p.id))
 return {todas,contraria,resto:resumen(resto),restoSimple:resumen(resto.filter(t=>t.solo)),
  fueraC:resumen(todas.filter(p=>p.id[0]!=='C'))}
}
salida('control069',{hash,datos:O.map(evaluar)})

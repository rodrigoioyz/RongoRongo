'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B532. Particiones en orden, con un bloque de grupos por W.
// Se permite alternativamente un solo W sin contraparte, y se acota el bloque mayor.
function repartos(g,f,vacio,max){
 const n=g.filter(s=>s.includes(384)).length
 const cuenta=Array(n+1).fill(0),ejemplos=[]
 function rec(i,j,saltos,k,partes){
  if(j===f.length){
   if(i===g.length&&saltos===vacio){
    cuenta[k]++
    if(k===n&&ejemplos.length<3)ejemplos.push(partes)
   }
   return
  }
  const tope=Math.min(max,g.length-i)
  for(let q=+(saltos>=vacio);q<=tope;q++){
   const extra=g.slice(i,i+q).filter(s=>s.includes(384)).length
   const hit=f[j].voz.includes(27)?extra:0
   rec(i+q,j+1,saltos+ +(q===0),k+hit,[...partes,q])
  }
 }
 rec(0,0,0,0,[])
 return {vacio,max,cuenta,ejemplos}
}
function medir(o){
 const L=capa(o),a=L.find(t=>t.id==='Br3')
 const inicio=a.filas.findIndex(t=>t.W===28)
 assert(a.filas[inicio].voz.includes(108)&&a.g[21].includes(755)&&a.g[35].includes(1))
 const g=a.g.slice(22,35)
 const br=a.filas.filter(t=>t.W>28&&t.voz.includes(6)).map(t=>{
  const f=a.filas.slice(inicio+1,a.filas.indexOf(t))
  return {hasta:t.W,verbos:f.filter(x=>x.voz.includes(27)).map(x=>x.W),
   repartos:[0,1].flatMap(v=>[13,3].map(q=>repartos(g,f,v,q)))}
 })
 const A=[],V=[],control=[]
 for(const {id,g,filas:f} of L){
  for(const [i,t] of g.entries())if(t.includes(445)&&g[i+7]?.includes(25))A.push({id,G:i+1,grupos:g.slice(i,i+8)})
  for(const [j,t] of f.entries())if(t.voz.includes(548)&&f[j+7]?.voz.includes(160))V.push({id,W:t.W,voz:f.slice(j,j+8)})
  const z=g.flatMap((s,i)=>s.includes(445)?[i+1]:[]),w=f.filter(t=>t.voz.includes(548)).map(t=>t.W)
  if(z.length||w.length)control.push({id,z,w})
 }
 return {gruposBr3:g,br,A,V,control}
}
salida('limitesGesto',{hash,datos:O.map(medir)})

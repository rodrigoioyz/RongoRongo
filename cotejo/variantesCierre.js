'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B462. Escoger clases de 002 por recuentos de otras lineas sin posiciones ni palabras vecinas.
const T=JSON.parse(require('./base.js').leer('tablets.json')).A
const l=capa(O[0]).filter(t=>t.id[0]==='A').map(({id,filas:f,g})=>{
 const v=T[id].replace(/\*$/,'').split('-')
 assert.equal(v.length,g.length)
 const x=v.flatMap((u,i)=>u.split(/[.:;]/).filter(n=>/^002[A-Za-z]*$/.test(n)).map(n=>({G:i+1,n,u})))
 const W=f.filter(r=>r.voz.includes(47)).map(r=>r.W)
 return {id,x,W}
})
const tipos=[...new Set(l.flatMap(t=>t.x.map(p=>p.n)))].sort()
assert.ok(tipos.length<15)
const todos=Array.from({length:2**tipos.length},(_,i)=>tipos.filter((_,k)=>i&(1<<k)))
function predice(ocultar){
 const filtro=(t,s)=>t.x.filter(x=>s.includes(x.n)).map(x=>x.G)
 const entreno=l.filter(t=>!ocultar.includes(t.id)),test=l.filter(t=>ocultar.includes(t.id))
 const opciones=todos.map(s=>{
  const e=entreno.map(t=>filtro(t,s).length-t.W.length)
  return {s,abs:e.reduce((a,b)=>a+Math.abs(b),0),err:e.filter(Boolean).length}
 })
 function ajuste(k){
  const coste=Math.min(...opciones.map(t=>t[k])),opt=opciones.filter(t=>t[k]===coste)
  return {coste,base:opciones.at(-1)[k],modelos:opt.map(t=>t.s),pred:test.map(t=>{
   const m=[...new Set(opt.map(x=>filtro(t,x.s).join('.')))].map(x=>x?x.split('.').map(Number):[])
   return {id:t.id,W:t.W,G:m,min:Math.min(...m.map(x=>x.length)),max:Math.max(...m.map(x=>x.length))}
  })}
 }
 return {ocultar,abs:ajuste('abs'),err:ajuste('err')}
}
const una=l.map(t=>predice([t.id]))
const aciertos=Object.fromEntries(['abs','err'].map(k=>[k,una.filter(r=>{let t=r[k].pred[0];return t.min===t.max&&t.max===t.W.length}).map(t=>t.ocultar[0])]))
salida('variantesCierre',{hash,tipos,l,una,aciertos,dos:predice(['Aa5','Aa6'])})

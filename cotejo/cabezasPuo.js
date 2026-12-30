'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B565. Unidad oral W e inspección inversa por grupos.
// Los motivos se definieron tras observar los ejemplos. No es una prueba a ciegas.
function clase(v){
 const a=v.includes(196),b=v.includes(287),c=v.includes(645)
 return a&&b?'puo_pouo':a?'puo_solo':b&&c?'poo_pouo':b?'pouo_solo':null
}
function medir(o){
 const L=capa(o)
 const filas=L.flatMap(({id,g,filas:f})=>f.map(({W,voz},j)=>{
  const centro=Math.floor((j+.5)*g.length/f.length)
  const objetivo=clase(voz)
  const grupos=g.flatMap((s,i)=>Math.abs(i-centro)<=1?[{G:i+1,s}]:[])
  return {id,W,voz,objetivo,centro:centro+1,grupos}
 }))
 const en=(s,b)=>s.some(n=>n>=b&&n<b+100)
 const cerca=(w,r,b)=>w.grupos.some(t=>Math.abs(t.G-w.centro)<=r&&en(t.s,b))
 const orales=filas.filter(w=>w.objetivo)
 function promedio(w,r,b){
  const linea=filas.filter(t=>t.id===w.id)
  return linea.filter(t=>cerca(t,r,b)).length/linea.length
 }
 function contar(A,r,b){
  const n=A.length,aciertos=A.filter(w=>cerca(w,r,b)).length
  const media=A.reduce((z,w)=>z+promedio(w,r,b),0)
  return {r,b,n,aciertos,media}
 }
 const grupos=['puo_pouo','puo_solo','poo_pouo','pouo_solo','sinEr3','contiguas'].map(tipo=>{
  const A=orales.filter(w=>tipo==='sinEr3'?w.objetivo==='puo_pouo'&&w.id!=='Er3':
   tipo==='contiguas'?w.voz.some((x,k)=>x===196&&w.voz[k+1]===287):w.objetivo===tipo)
  return {tipo,tabla:[100,200,300,400,500,600,700].flatMap(b=>[0,1].map(r=>contar(A,r,b)))}
 })
 const todos=L.flatMap(({id,g,filas:f})=>g.flatMap((s,i)=>{
  if(!en(s,500))return []
  const j=Math.floor((i+.5)*f.length/g.length)
  const cercanos=f.flatMap((t,n)=>Math.abs(j-n)<=1&&clase(t.voz)?[{W:t.W,tipo:clase(t.voz)}]:[])
  const proyectados=orales.filter(w=>w.id===id&&w.objetivo==='puo_pouo'&&Math.abs(w.centro-i-1)<=1).map(w=>w.W)
  return [{id,G:i+1,s,W:f[j].W,cercanos,proyectados}]
 }))
 const inversa={n:todos.length,dentroDeBandaOral:todos.filter(p=>p.proyectados.length).length,
  proyeccionDesdeG:todos.filter(p=>p.cercanos.some(q=>q.tipo==='puo_pouo')).length}
 return {N:filas.length,G:L.reduce((a,t)=>a+t.g.length,0),orales,grupos,inversa,todos}
}
salida('cabezasPuo',{hash,datos:O.map(medir)})

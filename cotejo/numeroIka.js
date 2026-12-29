'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// B496. Buscar dos repeticiones exactas con un elemento intercalado,
// seguidas de 009 / ragi. Ni ika ni los peces entran en esta condicion.
function localizar(a,final){
 const r=[]
 for(let i=0;i+3<a.length;i++){
  if(a[i]!==a[i+2]||a[i]===a[i+1]||a[i+3]!==final)continue
  if(a.slice(i,i+4).some(x=>x.split('.').some(v=>['0','999',''].includes(v))))continue
  r.push(i+1)
 }
 return r
}
function medir(o){
 const secuencias=[],paralelos=[],tras386=[],numeral=[]
 for(const {id,g,filas:f} of capa(o)){
  const gs=g.map(a=>a.join('.')),v=f.map(t=>t.voz.join('.'))
  const G=localizar(gs,'9'),W=localizar(v,'4')
  if(G.length||W.length)paralelos.push({id,
    figura:G.map(i=>({G:i,desdeTresAntes:gs.slice(Math.max(i-4,0),i+3)})),
    voz:W.map(i=>({W:f[i-1].W,desdeDosAntes:f.slice(Math.max(i-3,0),i+3)}))})
  for(let j=1;j<f.length;j++){
   if(f[j-1].voz.at(-1)===28&&f[j].voz.includes(169))secuencias.push({id,primero:f[j-1],segundo:f[j]})
  }
  const plano=g.flatMap((a,i)=>a.length?a.map(x=>({x,G:i+1})):[{x:0,G:i+1}])
  for(const [k,t] of plano.entries())if(t.x===386){
   const peces=[]
   for(let j=k+1;j<plano.length&&[700,710,711].includes(plano[j].x);j++)peces.push(plano[j])
   tras386.push({id,G:t.G,peces})
  }
  for(const t of f)if(t.voz.includes(169)&&t.voz.includes(345))numeral.push({id,...t})
 }
 return {paralelos,tras386,numeral,secuencias}
}
salida('numeroIka',{hash,datos:O.map(medir)})

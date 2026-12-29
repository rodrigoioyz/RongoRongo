'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B538. Conservar las otras tres menciones, con ubicacion de los vecinos
// anterior y posterior. El centro puede estar en una ligadura.
function medir(o){
 const L=capa(o),reglas=[
  {id:'Br8',x:9,y:8,a:4,b:174,n:3,m:3},
  {id:'Bv2',x:280,y:2,a:200,b:228,n:2,m:3},
  {id:'Cb7',x:760,y:3,a:220,b:123,n:3,m:3}
 ]
 if(L.find(t=>t.id==='Cb7').g.length===28)reglas[2].n=4
 return reglas.map(r=>{
  const graficos=[],orales=[],cruces=[]
  for(const {id,g,filas:f} of L){
   const gs=g.flatMap((s,i)=>s.includes(r.x)&&g[i+r.n]?.includes(r.y)?[i]:[])
   const ws=f.flatMap((s,i)=>s.voz.includes(r.a)&&f[i+r.m]?.voz.includes(r.b)?[i]:[])
   for(const i of gs)graficos.push([id,i+1])
   for(const j of ws)orales.push([id,f[j].W])
   for(const i of gs)for(const j of ws)cruces.push({id,G:i+1,g:g.slice(Math.max(i-2,0),i+r.n+1),
    W:f[j].W,v:f.slice(Math.max(j-2,0),j+r.m+1)})
  }
  // Para Cb7 la separacion cambia en D2 si 003 se adjunta al siguiente grupo.
  return {r,graficos,orales,cruces}
 })
}
salida('tresGesto',{hash,datos:O.map(medir)})

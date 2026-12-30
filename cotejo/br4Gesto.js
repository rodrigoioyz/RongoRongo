'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B531. Fijar la entrada a la repeticion sin 384, persona ni oho.
function medir(o){
 const L=capa(o),G=[],W=[],cortos=[],dobles=[]
 const busca=(a,v)=>a.flatMap((x,i)=>v.every((n,j)=>a[i+j]?.x===n)?[i]:[])
 for(const {id,g,filas:f} of L){
  const a=g.flatMap((s,i)=>(s.length?s:[0]).map(x=>({x,G:i+1})))
  for(const i of busca(a,[3,1,470,91,450])){
   G.push({id,desde:a[i].G,hasta:a[i+4].G,antes:a[i-1],sigue:a[i+5]})
  }
  for(const [i,s] of g.entries()){
   if(s.includes(63)&&g[i+2]?.includes(71))cortos.push({id,G:i+1,grupos:g.slice(i,i+3)})
   if(g[i-1]?.includes(384)&&s.includes(3)&&g[i+1]?.includes(470))dobles.push([id,i])
  }
  const voz=f.flatMap((r,i)=>r.voz.map(x=>({x,i})))
  // Para un comienzo fijo basta la continuacion mas temprana. Dos palabras
  // pueden pertenecer al mismo segmento. No se requiere adyacencia de tokens.
  for(const [j,t] of voz.entries())if(t.x===123){
   const ix=[t.i]
   let k=j
   for(const n of [6,109,23,40]){
    k=voz.findIndex((z,p)=>p>k&&z.x===n)
    if(k===-1)break
    ix.push(voz[k].i)
   }
   if(ix.length===5&&ix[4]-ix[0]<5)W.push({id,W:ix.map(i=>f[i].W),previa:f[t.i-1],anterior:f[t.i-2]})
  }
 }
 const otras=L.flatMap(({id,g,filas:f})=>g.some(t=>t.includes(384))?[{id,
   posiciones:g.flatMap((t,i)=>t.includes(384)?[i+1]:[]),
   oho:f.filter(t=>t.voz.includes(27)).map(t=>t.W)}]:[])
 return {G,W,cortos,dobles,otras}
}
salida('br4Gesto',{hash,datos:O.map(medir)})

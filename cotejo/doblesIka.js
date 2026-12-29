'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// B495. Los limites se fijan con los seis 005 simples y las seis frases
// completas te hau tea. Se informa cada intervalo, incluidos los vacios.
function medir(o){
 const extremos=[],dobles=[],casos=[]
 for(const {id,g,filas:f} of capa(o)){
  const G=g.flatMap((a,i)=>a.join('.')==='5'?[i+1]:[])
  const W=f.flatMap((t,i)=>t.voz.join('.')==='3.66.189'?[i+1]:[])
  if(G.length>=4||W.length>=4)extremos.push({id,G,W})
  if(G.length===W.length&&G.length>=2){
   for(let j=1;j<G.length;j++){
    const gs=g.slice(G[j-1],G[j]-1),vs=f.slice(W[j-1],W[j]-1)
    casos.push({id,limitesG:G.slice(j-1,j+1),limitesW:[f[W[j-1]-1].W,f[W[j]-1].W],gs,vs})
   }
  }
  for(let j=0;j<g.length;j++){
   if(g[j].join('.')!=='700'||g[j-1]?.join('.')==='700')continue
   let b=j+1
   while(g[b]?.join('.')==='700')b++
   if(b-j>=2)dobles.push({id,grupos:[j+1,b],antes:g[j-1],despues:g[b],
     ika:f.filter(t=>t.voz.includes(169))})
  }
 }
 const pisar=casos.filter(t=>t.gs.some(a=>a.some(n=>[700,710,711].includes(n)))||
   t.vs.some(v=>v.voz.includes(169)))
 return {extremos,dobles,intervalos:casos.length,pisar,Er5:casos.filter(t=>t.id==='Er5')}
}
salida('doblesIka',{hash,datos:O.map(medir)})

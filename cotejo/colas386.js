'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B508. El alcance del número y los límites editoriales de las expresiones.
function medir(o){
 const L=capa(o),dos=[],signo85=[],tui=[],frases=[],acuerdos=[]
 for(const {id,g,filas:f} of L){
  for(const [i,a] of g.entries())if(a.includes(85))
   signo85.push({id,G:i+1,a,ika:f.filter(t=>t.voz.includes(169)).map(t=>t.W)})
  for(const [i,t] of f.entries()){
   const v=t.voz
   if(v.includes(169)&&v.includes(345))dos.push({id,W:t.W,v,entre:v.slice(Math.min(v.indexOf(169),v.indexOf(345))+1,Math.max(v.indexOf(169),v.indexOf(345)))})
   if(v.includes(434)){
    const d=[-1,0,1].filter(k=>f[i+k]?.voz.includes(169))
    tui.push({id,W:t.W,v,ika:d.map(k=>f[i+k].W),dist:d})
   }
   for(let j=0;j<=v.length-3;j++){
    if(v.slice(j,j+3).join('.')!=='7.66.434')continue
    if(v[j+3]===169||v.length===j+3&&f[i+1]?.voz[0]===169)
     frases.push({id,W:t.W,hasta:v[j+3]===169?t.W:f[i+1].W})
   }
  }
  // Todos los puntos de partida de rostro + dos en la misma línea.
  // Buscar 209 y dos grupos más allá, sin imponer el valor de ese grupo.
  const anclas=f.filter(t=>t.voz.includes(202)&&t.voz.includes(345))
  for(const [i,a] of g.entries())if(a.join('.')==='209'&&g[i+2]){
   for(const t of anclas){
    const j=f.indexOf(t)
    if(f[j+2])acuerdos.push({id,G:i+1,W:t.W,grupos:g.slice(i,i+3),voz:f.slice(j,j+3)})
   }
  }
 }
 return {dos,signo85,tui,frases,acuerdos}
}
salida('colas386',{hash,datos:O.map(medir)})

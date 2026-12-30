'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const leg=x=>x>0&&x!==999
function prueba(mat){
 const contextos=[],alternantes=[],dobles=[],ramas=[]
 for(const [id,g] of mat){
  const f=g.flatMap((a,i)=>a.map((x,k)=>({x,G:i+1,k:k+1})))
  const v=f.map(t=>t.x)
  for(const [i,{x,G,k}] of f.entries()){
   const [a,b,c,d,e]=v.slice(i,i+5)
   const u={id,G,k}
   const izq=v[i-1]??null
   if(x===730||x===790)contextos.push({...u,x,izq,der:b??null,grupo:g[G-1]})
   if([a,b,c,d].every(leg)&&a===c&&b===d&&a!==b){
    const t={...u,a,b,sigue:e??null}
    if(b===1)alternantes.push(t)
    if([730,790].includes(a))dobles.push(t)
   }
   if([a,b,c,d].every(leg)&&a===c&&a!==b&&a!==d&&(a===381||b===68&&d===600))
    ramas.push({...u,a,b,d})
  }
 }
 function fuera(t){
  return !(/^H[vb]9$/.test(t.id)&&t.G>=17&&t.G<=53||/^P[vb]10$/.test(t.id)&&t.G>=29&&t.G<=56)
 }
 function comparar(grupos){
  const a=grupos.filter(t=>t.x===790),b=grupos.filter(t=>t.x===730)
  const pares=a.flatMap(x=>b.filter(y=>leg(x.izq)&&leg(x.der)&&x.izq===y.izq&&x.der===y.der).map(y=>[x,y]))
  return {n:[a.length,b.length],antesUno:[a,b].map(g=>g.filter(t=>t.der===1).length),pares}
 }
 return {total:comparar(contextos),fuera:comparar(contextos.filter(fuera)),contextos,alternantes,dobles,ramas}
}
salida('nombresSerieHP',{hash,datos:M.map(prueba)})

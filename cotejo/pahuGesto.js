'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


const valido=x=>Number.isInteger(x)&&x>0&&x!==999
function extraer(m){
 return m.map(([id,g])=>{
  const a=g.flatMap((s,i)=>(s.length?s:[0]).map((x,j)=>({id,G:i+1,K:j+1,x})))
  return a.map((t,i)=>({a,i,t}))
 })
}
function flancos(x,y){
 const izq=[],der=[]
 const igual=k=>valido(x.a[x.i+k]?.x)&&x.a[x.i+k].x===y.a[y.i+k]?.x
 for(let k=-1;igual(k);k--)izq.unshift(x.a[x.i+k].x)
 for(let k=1;igual(k);k++)der.push(x.a[x.i+k].x)
 const espacio=x.a===y.a?Math.abs(x.i-y.i):Infinity
 const r=Math.min(izq.length,der.length,Math.floor((espacio-1)/2))
 return {x:x.t,y:y.t,izq,der,r}
}
// B540. Tomar el motivo de Bv12 en los dos sentidos. Sin usar 384 o 386.
function medir(o){
 const L=capa(o),lugares=[],voces=[],cruces=[]
 for(const {id,g,filas:f} of L){
  const gr=extraer([[id,g]])[0]
  const a=gr.filter(s=>s.t.x===73&&[6,64].includes(s.a[s.i+1]?.x)).map(s=>[s.t.G,s.a[s.i+1].x])
  const b=f.flatMap((s,j)=>s.voz.includes(413)?[{W:s.W,antes:f[j-1],t:s,sigue:f[j+1]}]:[])
  if(a.length)lugares.push({id,a,rima:f.filter(t=>t.voz.includes(70)).map(t=>t.W)})
  if(b.length)voces.push({id,b})
  if(a.length&&b.length)cruces.push({id,a,b:b.map(t=>[t.W,t.sigue?.W,t.sigue?.voz.includes(70)])})
 }
 return {lugares,voces,cruces}
}
// B541. No exigir ni el 386 anterior ni los valores 206/070.
function marco(m){
 const s=extraer(m).flat(),candidatos=[]
 for(const t of s){
  const a=t.a,i=t.i
  if(a[i-2]?.x===61&&a[i+1]?.x===91&&a[i+2]?.x===91)
   candidatos.push({lugar:t.t,v:a.slice(Math.max(0,i-5),i+5).map(v=>v.x)})
 }
 return candidatos
}
salida('pahuGesto',{hash,voz:O.map(medir),marcos:M.map(marco)})

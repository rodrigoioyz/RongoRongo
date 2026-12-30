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
// B527. Conservar tambien los casos que mantienen la mano.
function medir(m){
 const a=extraer(m).flat()
 return [240,250,600].map(b=>{
  const s=a.filter(p=>[b+4,b+6].includes(p.t.x)),pares=[]
  for(const [i,x] of s.entries())for(const y of s.slice(i+1)){
   const p=flancos(x,y)
   if(!p.r)continue
   p.donde=x.t.id===y.t.id?'linea':x.t.id[0]===y.t.id[0]?'pieza':'otras'
   p.cambia=x.t.x!==y.t.x
   pares.push(p)
  }
  return {b,totales:[4,6].map(k=>s.filter(p=>p.t.x===b+k).length),pares}
 })
}
salida('reservaGesto',{hash,datos:M.map(medir)})

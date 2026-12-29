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
// B529. Extraer por orden fisico de la matriz. No deducir equivalencias de numeros de linea.
function medir(m){
 const mezclas=[],pos73=[],sustituciones=[],variables=[]
 for(const a of extraer(m)){
  if(!a.length)continue
  const id=a[0].t.id
  const mano=a.filter(t=>[6,64].includes(t.t.x))
  const grupos=a.filter(t=>[384,386].includes(t.t.x))
  const vista=t=>({G:t.t.G,K:t.t.K,izq:t.a.slice(Math.max(0,t.i-3),t.i).map(e=>e.x),x:t.t.x,der:t.a.slice(t.i+1,t.i+4).map(e=>e.x)})
  if(new Set(grupos.map(t=>t.t.x)).size>1)mezclas.push({id,grupos:grupos.map(vista)})
  for(const x of mano){
   if(x.a[x.i-1]?.x===73)pos73.push({id,...vista(x),junta:x.t.G===x.a[x.i-1].G})
   for(const y of mano)if(x.t.x===6&&y.t.x===64){
    const par=flancos(x,y)
    if(par.r)sustituciones.push(par)
    if(par.izq.length||par.der.length)variables.push([id,x.t.G,y.t.G,par.izq.length,par.der.length])
   }
  }
 }
 return {mezclas,pos73,sustituciones,variables}
}
salida('bastonGesto',{hash,datos:M.map(medir)})

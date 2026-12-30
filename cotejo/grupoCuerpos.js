'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B561. Primero indexar todos los pares de grupos de alrededor, sin consultar el central.
const {una,dos}=require('./coberturaCuerpos.json')
const bases=[...una,...dos]
const valido=a=>a?.length&&a.every(x=>x>0&&x!==999)
function medir(m){
 const tabla=new Map()
 for(const [id,g] of m)for(let i=1;i+1<g.length;i++){
  if(!valido(g[i-1])||!valido(g[i+1]))continue
  const llave=JSON.stringify([g[i-1],g[i+1]])
  if(!tabla.has(llave))tabla.set(llave,[])
  tabla.get(llave).push({id,G:i+1,g:g[i]})
 }
 const casos=[]
 for(const [llave,l] of tabla){
  for(const [n,a] of l.entries())for(const b of l.slice(n+1)){
   if(a.id===b.id&&Math.abs(a.G-b.G)<3)continue
   if(!valido(a.g)||!valido(b.g)||a.g.length!==b.g.length)continue
   const k=a.g.flatMap((x,i)=>x!==b.g[i]?[i]:[])
   if(k.length!==1)continue
   const [x,y]=[a,b].map(t=>t.g[k[0]]).sort((u,v)=>u-v)
   if(!bases.includes(x-4)||y!==x+2)continue
   casos.push({b:x-4,K:k[0]+1,vecinos:JSON.parse(llave),a,bis:b})
  }
 }
 return {entornos:tabla.size,casos}
}
const {leer}=require('./base.js')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const formas=[]
for(const [id,t] of Object.entries(T))for(const [i,g] of t.split('-').entries()){
 for(let [et] of g.matchAll(/[0-9]+[a-zA-Z!?]*/g)){
  const n=parseInt(et,10),b=n-n%10
  if(bases.includes(b)&&[4,6].includes(n-b))formas.push({id,G:i+1,g,et,n,b})
 }
}
const adornos=bases.map(b=>({b,formas:[b+4,b+6].map(n=>{
 const a=formas.filter(p=>p.n===n)
 return {n,total:a.length,s:a.filter(p=>p.et.includes('s')).length,
  casos:a.filter(p=>p.et.includes('s')||b===570)}
})}))
salida('grupoCuerpos',{hash,datos:M.map(medir),adornos})

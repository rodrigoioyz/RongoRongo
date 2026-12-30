'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B563. Recuperar las dos líneas sin usar 005, 069 ni las palabras de los intervalos.
// Sin elegir previamente 002, 010 o inoino, se guarda además todo intercambio de este tipo.
const valido=x=>x>0&&x!==999
const comunes=(a,b)=>[...new Set(a)].filter(x=>b.includes(x))
function pares(A,criterio){
 const v=[]
 for(const [i,a] of A.entries())for(const b of A.slice(i+1))
  if(a.id!==b.id&&criterio(a,b))v.push({a,b})
 return v
}
function medir(o){
 const L=capa(o),dibujos=[],voces=[]
 for(const {id,g,filas:f} of L){
  const a=g.flatMap((s,i)=>(s.length?s:[0]).map((x,k)=>({x,G:i+1,K:k+1})))
  for(let j=0;j+6<a.length;j++){
   const r=a.slice(j,j+7),x=r.map(v=>v.x)
   if(!x.every(valido)||![2,4,6].every(d=>x[d]===x[0]))continue
   dibujos.push({id,inicio:j+1,ancla:x[0],previo:x[1],interiores:[x[3],x[5]],r})
  }
  for(let j=0;j+5<f.length;j++){
   const r=f.slice(j,j+6)
   const anclas=[1,3,5].reduce((s,d)=>comunes(s,r[d].voz),r[0].voz)
   for(const ancla of anclas)voces.push({id,inicio:r[0].W,ancla,interiores:[r[2].voz,r[4].voz],r})
  }
 }
 const cruces=pares(dibujos,(a,b)=>a.ancla===b.ancla&&a.interiores[0]!==a.interiores[1]&&
  a.interiores[0]===b.interiores[1]&&a.interiores[1]===b.interiores[0]).map(({a,b})=>{
   const matches=voces.filter(v=>v.id===a.id).flatMap(v=>voces.filter(w=>w.id===b.id&&w.ancla===v.ancla)
    .map(w=>({ancla:v.ancla,W:[v.inicio,w.inicio],diagonal:v.interiores.map((t,i)=>comunes(t,w.interiores[1-i])),
     recta:v.interiores.map((t,i)=>comunes(t,w.interiores[i]))})))
   return {a,b,matches}
  })
 const marco=dibujos.filter(d=>d.ancla===2&&d.previo===10)
 const voz=voces.filter(t=>t.ancla===228)
 return {lineas:L.length,ventanasConCuatro:dibujos.length,ventanasOrales:voces.length,
  conDos:dibujos.filter(t=>t.ancla===2),marco,voz,cruces}
}
salida('inversion069',{hash,datos:O.map(medir)})

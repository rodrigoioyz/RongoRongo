'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const citas=['Aa6','Ab4','Br7','Br8','Bv8','Bv11','Ev3','Ev6','Ev7']
const familia=[1,53,156], ampliada=[...familia,278,498]
const lunar=['Ca6','Ca7','Ca8']
function analizar(o,claves){
 const L=capa(o)
 const anclas=[]
 for(const {id,g,filas:f} of L.filter(t=>lunar.includes(t.id))){
  const G=g.flatMap((t,i)=>t.includes(711)?[i]:[])
  const W=f.flatMap((t,i)=>t.voz.includes(169)?[i]:[])
  assert.equal(G.length,W.length)
  for(const [h,k] of G.entries()){
   const u=W[h],texto=f.slice(u+1,W[h+1]).map(t=>t.voz)
   const grafia=g.slice(k+1,G[h+1])
   anclas.push({id,G:k+1,W:f[u].W,grafia:grafia.slice(0,3),texto:texto.slice(0,2),
    primero:texto[0]?.some(v=>claves.includes(v)),segundo:texto[1]?.some(v=>claves.includes(v))??null})
  }
 }
 const lineas=L.map(({id,g,filas:f})=>{
  const formas=f.flatMap((t,j)=>t.voz.some(v=>claves.includes(v))?[{W:t.W,v:t.voz.filter(v=>claves.includes(v)),j}]:[])
  const grupos=g.flatMap((a,i)=>{
   if(!a.includes(10))return []
   const q=Math.floor((i+.5)*f.length/g.length)
   const dist=formas.length?Math.min(...formas.map(t=>Math.abs(t.j-q))):null
   return [{G:i+1,a,W:f[q].W,dist}]
  })
  const n=f.length
  const inicio=grupos.map(t=>f.findIndex(z=>z.W===t.W))
  const giros=Array.from({length:n},(_,q)=>inicio.filter(j=>formas.some(t=>Math.abs((j+q)%n-t.j)<=1)).length)
  return {id,formas,grupos,esperado:giros.reduce((a,b)=>a+b,0)/n}
 }).filter(t=>t.grupos.length||citas.includes(t.id))
 function cuenta(a){
  const b=a.flatMap(t=>t.grupos)
  return {esperado:a.reduce((s,t)=>s+t.esperado,0),lineas:a.length,conForma:a.filter(t=>t.formas.length).length,grupos:b.length,proximos:[0,1,2].map(r=>b.filter(t=>t.dist!==null&&t.dist<=r).length)}
 }
 const seleccion=lineas.filter(t=>citas.includes(t.id))
 const otras=lineas.filter(t=>!citas.includes(t.id)&&!lunar.includes(t.id))
 assert.equal(seleccion.length,9)
 return {anclas,lineas,citadas:cuenta(seleccion),otras:cuenta(otras)}
}
salida('tuuSerieHP',{hash,citas,familia,ampliada,datos:O.map(o=>analizar(o,familia)),sensibilidad:O.map(o=>analizar(o,ampliada))})

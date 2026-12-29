// B207–B208 · node baston/copiasEv7.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

function tipos(a,n){
 const d=new Map()
 a.forEach((v,i)=>{
  if(!v.length||v.some(x=>!x||x===999))return
  const k=v.join('.')
  if(!d.has(k))d.set(k,[])
  d.get(k).push(i+1)
 })
 return [...d].filter(([,p])=>p.length>=n)
}
// Para cada primer lugar, los siguientes quedan determinados salvo un salto de +/-1.
function ajustes(w,g){
 const r=[],s=new Set(g)
 function paso(a,c){
  const i=a.length
  if(i===w.length){r.push({a,c});return}
  const t=a.at(-1)+w[i]-w[i-1]
  for(const h of c?[0]:[0,-1,1]){
   const p=t+h
   if(p>a.at(-1)&&s.has(p))paso([...a,p],c+Math.abs(h))
  }
 }
 for(const p of g)paso([p],0)
 return r
}
function situar(w,a,g){
 if(g<a[0]||g>a.at(-1))return null
 const i=a.findIndex(p=>p>=g)
 if(g===a[i])return [w[i]]
 const x=a[i-1],y=w[i-1],z=a[i],t=w[i]
 const d=t-y-(z-x)
 const base=y+g-x
 if(!d)return [base]
 if(d>0)return Array.from({length:t-y-1},(_,k)=>base+Number(y+k+1<=base))
 return Array.from({length:z-x-1},(_,k)=>x+k+1===g?null:base-Number(x+k+1<g))
}
function comparar(voces,grupos,detalle){
 const r=[]
 for(const [v,w] of voces)for(const [u,g] of grupos){
  if(w.length>g.length)continue
  const rutas=ajustes(w,g)
  r.push({v,u,w,g,exactas:rutas.filter(q=>!q.c).length,una:rutas.filter(q=>q.c).length,
    ...(detalle?{rutas:rutas.map(q=>({...q,g10:situar(w,q.a,10)}))}:{})})
 }
 return r
}
function resumen(r){
 return {pares:r.length,paresExactos:r.filter(a=>a.exactas).length,paresConUna:r.filter(a=>a.una).length,
  paresConAjuste:r.filter(a=>a.una+a.exactas).length,exactas:r.reduce((s,a)=>s+a.exactas,0),una:r.reduce((s,a)=>s+a.una,0)}
}
function tabular(e,n){
 const lineas=e.map(([id,W,G])=>{
  const voces=tipos(W,n),grupos=tipos(G,n),r=comparar(voces,grupos,id==='Ev7')
  return {id,voces:voces.length,grupos:grupos.length,...resumen(r),r}
 })
 const aparte=lineas.filter(l=>l.id!=='Ev7')
 return {n,ev:lineas.find(l=>l.id==='Ev7'),otras:{lineas:aparte.length,elegibles:aparte.filter(l=>l.pares).length,
  conAjuste:aparte.filter(l=>l.paresConAjuste).length,...resumen(aparte.flatMap(l=>l.r))},
  resto:aparte.filter(l=>l.pares).map(l=>({...l,r:l.r.filter(p=>p.exactas+p.una)}))}
}
// Control añadido después de ver que el giro conserva las cuatro distancias sin cruzar el borde.
// Uniforme sobre conjuntos de cuatro posiciones, con todos los tipos gráficos elegibles.
function conjuntos(N,grupos){
 const acumulado={total:0,exacto:0,unoOMenos:0,unaRuta:0,unaExactaSinOtra:0}
 for(let j=1;j<=N-3;j++)for(let k=j+1;k<=N-2;k++)for(let l=k+1;l<=N-1;l++)for(let p=l+1;p<=N;p++){
  const rutas=grupos.filter(([,g])=>g.length>=4).flatMap(([,g])=>ajustes([j,k,l,p],g))
  const exacto=rutas.some(q=>q.c===0)
  acumulado.total++
  acumulado.exacto+=Number(exacto)
  acumulado.unoOMenos+=Number(rutas.length>0)
  acumulado.unaRuta+=Number(rutas.length===1)
  acumulado.unaExactaSinOtra+=Number(exacto&&rutas.length===1)
 }
 return acumulado
}
function medir(e){
 assert.equal(e.length,83)
 const [,W,G]=e.find(([id])=>id==='Ev7')
 const voz=tipos(W,4),grupos=tipos(G,3)
 const retirar=voz.filter(([,w])=>w.length===4).flatMap(([v,w])=>w.map(x=>{
  const r=comparar([[v,w.filter(y=>y!==x)]],grupos,true)
  return {v,x,...resumen(r),r:r.filter(a=>a.exactas+a.una)}
 }))
 const giros=voz.map(([v,w])=>{
  const casos=Array.from({length:W.length},(_,k)=>{
   const desplazadas=w.map(y=>1+(y+k-1)%W.length).sort((a,b)=>a-b)
   const r=comparar([[v,desplazadas]],grupos,false)
   return {k,...resumen(r)}
  })
  return {v,w,total:casos.length,exactos:casos.filter(x=>x.exactas).map(x=>x.k),conAjuste:casos.filter(x=>x.paresConAjuste).map(x=>x.k)}
 })
 return {conjuntos:conjuntos(W.length,grupos),tramo:G.slice(12,19),cuatro:tabular(e,4),tres:tabular(e,3),retirar,giros}
}
salida('copiasEv7',{hashM,matrices:O.map(medir)})

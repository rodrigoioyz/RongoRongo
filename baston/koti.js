// B32. node baston/koti.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}

const glifos=[16,17], voces=[45,86]
const celdas=glifos.flatMap(g=>voces.map(w=>[g,w]))
const sumar=v=>v.reduce((a,b)=>a+b,0)
function puntos(filas,codigos,n){
 return filas.flatMap((f,i)=>{
   const m=codigos.filter(c=>f.includes(c))
   assert(m.length<=1)
   return m.length?[{c:m[0],i:i+1,p:n?Math.floor((i+.5)*n/filas.length):i}]:[]
 })
}
// Asociar sin mirar las etiquetas. Retener el intervalo de puntajes de TODOS los óptimos.
// Las etiquetas puntúan el resultado pero no intervienen en la selección.
function unir(A,B,r){
 function f(i,j){
  if(i===A.length)return {n:0,d:0,lo:0,hi:0,path:[]}
  let z=f(i+1,j)
  for(let k=j;k<B.length;k++){
   let a=A[i],b=B[k],d=Math.abs(a.p-b.p)
   if(d>r)continue
   let u=f(i+1,k+1),s=(a.c===16)===(b.c===45)?1:-1
   let t={n:u.n+1,d:u.d+d,lo:u.lo+s,hi:u.hi+s,path:[[a.i,a.c,b.p+1,b.c],...u.path]}
   if(t.n>z.n||t.n===z.n&&t.d<z.d)z=t
   else if(t.n===z.n&&t.d===z.d)z={...z,lo:Math.min(z.lo,t.lo),hi:Math.max(z.hi,t.hi)}
  }
  return z
 }
 return f(0,0)
}
assert.deepEqual((({lo,hi})=>[lo,hi])(unir([{i:1,p:1,c:16}],[{p:0,c:45},{p:2,c:86}],1)),[-1,1])
function giro(A,B,r){
 let z=unir(A,B,r)
 let m=celdas.map(([a,b])=>unir(A.filter(t=>t.c===a),B.filter(t=>t.c===b),r).n)
 return {z,m}
}
function preparar([l,W,G],r){
 let A=puntos(G,glifos,W.length),B=puntos(W,voces)
 if(!A.length&&!B.length)return []
 let giros=Array.from({length:A.length&&B.length?W.length:1},(_,k)=>giro(A,B.map(t=>({...t,p:(t.p+k)%W.length})).sort((a,b)=>a.p-b.p),r))
 return [{l,L:W.length,N:G.length,A:A.map(a=>[a.i,txt(G[a.i-1]),a.p+1,a.c]),B:B.map(b=>[b.i,b.c]),giros,
 // Control exploratorio. Intercambiar las dos etiquetas sin mover sus posiciones.
   cambio:new Set(B.map(v=>v.c)).size===2?unir(A,B.map(b=>({...b,c:b.c===45?86:45})),r):undefined}]
}
// Convolución con multiplicidad entera. Un giro independiente por línea. Se incluye el observado.
function control(R,fn,umbral){
 let hist=new Map([[0,1n]])
 for(const {giros} of R){
  const prox=new Map()
  for(const [s,n] of hist)for(const g of giros){
   const k=s+fn(g)
   prox.set(k,(prox.get(k)||0n)+n)
  }
  hist=prox
 }
 let suma=0n,total=0n,cola=0n
 for(const [k,n] of hist){
  total+=n
  suma+=n*BigInt(k)
  if(k>=umbral)cola+=n
 }
 return {umbral,media:Number(suma)/Number(total),cola:String(cola),total:String(total),p:Number(cola)/Number(total)}
}
function medir(R){
 let n=glifos.map(g=>sumar(R.map(t=>t.A.filter(a=>a[3]===g).length)))
 let w=voces.map(c=>sumar(R.map(t=>t.B.filter(b=>b[1]===c).length)))
 let m=celdas.map(([g,c],i)=>({g,c,...control(R,t=>t.m[i],sumar(R.map(t=>t.giros[0].m[i])))}))
 let s=k=>sumar(R.map(t=>t.giros[0].z[k]))
 return {n,w,m,pares:s('n'),distancia:s('d'),lo:control(R,t=>t.z.lo,s('lo')),hi:control(R,t=>t.z.hi,s('hi')),conservador:control(R,t=>t.z.hi,s('lo'))}
}
function analizar(o,r){
 let R=o.filter(([l])=>l!=='Bv11').flatMap(row=>preparar(row,r))
 return {r,principal:medir(R),sinEr2:medir(R.filter(t=>t.l!=='Er2')),sinE:medir(R.filter(t=>t.l[0]!=='E')),
  detalle:R.map(({giros,...t})=>({...t,...giros[0]}))}
}
assert.deepEqual(O[0].map(([l,W])=>[l,W]),O[1].map(([l,W])=>[l,W]))
const [D1,D2]=O.map(o=>[2,0,1].map(r=>analizar(o,r)))
emitir('koti.json',{sha256,glifos,voces,celdas,D1,D2})

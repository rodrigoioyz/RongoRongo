// B38. node baston/lenguaKoti.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const H=[1,11,13,15,50,101,105,164,165] // Barthel (1958), p. 205, tipo d
const K=[45,86,73] // oral, en orden koti, kotia, kokoti
const HENUA=6
const rango=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const va=(a,lista)=>a.some(x=>lista.includes(x))
const leg=a=>a?.length>0 && a.every(x=>Number.isInteger(x)&&x>0&&x!==999)
const suma=a=>a.reduce((x,y)=>x+y,0)
const fam=l=>'HPQ'.includes(l[0])?'HPQ':'GK'.includes(l[0])?'GK':l[0]
const forma=a=>a.map(x=>String(x).padStart(3,'0')).join('.')
const cuenta=(a,fn)=>a.filter(fn).length
const diana=g=>[16,17].filter(t=>g.includes(t))
// Máximo de pares ordenados con tolerancia r. Para dos listas ordenadas, si
// los dos primeros son compatibles, tomarlos deja la cola más larga posible.
function pares(A,B,r){
 let i=0,j=0,P=[]
 while(i<A.length&&j<B.length){
  if(A[i].p<B[j]-r)i++
  else if(A[i].p>B[j]+r)j++
  else P.push([A[i++].g,B[j++]])
 }
 return P
}
assert.equal(pares([{p:3},{p:4}],[4],2).length,1)
function ciclos(lista){
 const observado=suma(lista.map(a=>a[0]))
 let hist=[1n]
 for(const a of lista){
  let t=Array(hist.length+Math.max(...a)).fill(0n)
  for(let k of a)for(let i=0;i<hist.length;i++)t[i+k]+=hist[i]
  hist=t
 }
 const total=hist.reduce((s,n)=>s+n,0n)
 const cola=hist.slice(observado).reduce((s,n)=>s+n,0n)
 return {observado,media:suma(lista.map(a=>suma(a)/a.length)),cola:String(cola),total:String(total),fraccion:Number(cola)/Number(total)}
}
function oral(o,t,r,sinK){
 const filas=[]
 for(const [l,w,g] of o){
  if(l==='Bv11'||!g.some(a=>a.includes(t)))continue
  const pts=g.map((a,i)=>({a,g:i+1,p:1+Math.floor((i+.5)*w.length/g.length)}))
  const puntos=pts.filter(q=>q.a.includes(t))
  const otros=pts.filter(q=>!va(q.a,[16,17])&&va(q.a,H))
  const juntos=pts.filter(q=>puntos.includes(q)||otros.includes(q))
  const voces=w.flatMap((a,i)=>a.includes(HENUA)&&(!sinK||!va(a,K))?[i+1]:[])
  const giros=rango(w.length,k=>voces.map(v=>1+(v-1+k)%w.length).sort((a,b)=>a-b))
  const cuentas=giros.map(v=>pares(puntos,v,r).length)
  const ganancias=giros.map(v=>pares(juntos,v,r).length-pares(otros,v,r).length)
  const detalle=puntos.map(({g:i,p,a})=>({
   i,p,grupo:forma(a),segmentos:voces.filter(v=>Math.abs(v-p)<=r),
   vecinos:otros.filter(q=>Math.abs(q.g-i)<=2).map(q=>[q.g,forma(q.a)])
  }))
  filas.push({l,detalle,cuentas,ganancias})
 }
 return {t,r,sinK,n:suma(filas.map(f=>f.detalle.length)),cobertura:ciclos(filas.map(f=>f.cuentas)),
  adicionales:ciclos(filas.map(f=>f.ganancias)),filas:r===2?filas.map(f=>({l:f.l,detalle:f.detalle,cubiertos:f.cuentas[0],adicionales:f.ganancias[0]})):undefined}
}
// Cada ventana es una exposición gráfica. No hay recitado en esta prueba.
function grafica(m){
 const filas=[]
 for(const [l,G] of m){
  if('ABCE'.includes(l[0]))continue
  for(const [i,g] of G.entries()){
   if(!diana(g).length)continue
   assert.equal(diana(g).length,1)
   const t=diana(g)[0]
   const V=rango(5,j=>G[i+j-2])
   const vecinos=V.filter((a,j)=>j!==2)
   const ok=V.every(leg)
   filas.push({l,i:i+1,t,familia:fam(l),ventana:V.map(a=>a?forma(a):'_'),ok,
    H:ok?vecinos.some(a=>va(a,H)):null,uno:ok?vecinos.some(a=>a.includes(1)):null})
  }
 }
 function contar(a){
  return [16,17].map(t=>{
   const f=a.filter(f=>f.t===t&&f.ok)
   return {t,n:f.length,conFamilia:cuenta(f,q=>q.H),conUno:cuenta(f,q=>q.uno)}
  })
 }
 const familias=[...new Set(filas.map(f=>f.familia))].sort()
 return {total:contar(filas),sinHPQ:contar(filas.filter(f=>f.familia!=='HPQ')),
  porFamilia:Object.fromEntries(familias.map(z=>[z,contar(filas.filter(f=>f.familia===z))])),filas}
}
function frases(o){
 const filas=o.filter(([l])=>l!=='Bv11').flatMap(([l,w])=>w.flatMap((a,j)=>va(a,K)?[{l,j:j+1,a}]:[]))
 return K.map(k=>{
  const f=filas.filter(q=>q.a.includes(k))
  return {k,n:f.length,henua:cuenta(f,q=>q.a.includes(HENUA)),hia:cuenta(f,q=>q.a.includes(72)),filas:f}
 })
}
const modelo=o=>[2,1,0].flatMap(r=>[false,true].flatMap(b=>[16,17].map(t=>oral(o,t,r,b))))
assert.deepEqual(frases(O[0]),frases(O[1]))
const datos={sha256,H,K,frases:frases(O[0]),oral:O.map(modelo),externo:M.map(grafica)}
if(process.argv.includes('--verificar')){
 assert.deepEqual(JSON.parse(JSON.stringify(datos)),JSON.parse(fs.readFileSync(path.join(__dirname,'lenguaKoti.json'),'utf8')))
 console.log('OK lenguaKoti.json')
} else console.log(JSON.stringify(datos,null,2))

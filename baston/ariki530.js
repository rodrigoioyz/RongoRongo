// B12. node baston/ariki530.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// La unidad de rotación es el renglón, nunca una aparición suelta.
const palabra=48
const criterios={
  libre530:g=>texto(g)==='530',
  unido530:g=>g.includes(530)&&g.length>1,
  todo530:g=>g.includes(530),
  familia:g=>g.some(n=>n>=530&&n<=539),
  control522:g=>g.includes(522)
}
function combinar(x,y){
  const z=Array(x.length+y.length-1).fill(0n)
  x.forEach((a,i)=>y.forEach((b,j)=>{z[i+j]+=a*b}))
  return z
}
function probar(ed,aceptar){
  let dist=[1n]
  const lineas=[]
  for(const [l,W,G] of ed){
    const n=G.length,m=W.length
    const donde=W.flatMap((v,i)=>v.includes(palabra)?[i+1]:[])
    const grupos=G.flatMap((g,i)=>{
      if(!aceptar(g))return []
      const c=1+Math.floor((i+.5)*m/n),a=Math.max(1,c-2),b=Math.min(m,c+2)
      return [{g:i+1,codigo:texto(g),c,a,b,coincidencias:donde.filter(w=>w>=a&&w<=b)}]
    })
    if(!grupos.length)continue
    const hist=Array(grupos.length+1).fill(0)
    for(let d=0;d<m;d++){
      const coincide=({a,b})=>donde.some(w=>{const t=(w-1+d)%m+1;return t>=a&&t<=b})
      hist[grupos.filter(coincide).length]++
    }
    dist=combinar(dist,hist.map(h=>BigInt(h)))
    lineas.push({l,n,m,donde,grupos,hist})
  }
  const n=lineas.flatMap(t=>t.grupos).length
  const aciertos=lineas.flatMap(t=>t.grupos).filter(g=>g.coincidencias.length>0).length
  const conPalabra=lineas.filter(t=>t.donde.length)
  const suma=a=>a.reduce((s,x)=>s+x,0n)
  const tot=suma(dist),cola=suma(dist.slice(aciertos))
  assert.equal(tot,lineas.reduce((s,t)=>s*BigInt(t.m),1n))
  return {n,lineasConSigno:lineas.length,lineasConAmbos:conPalabra.length,enLinea:conPalabra.flatMap(t=>t.grupos).length,aciertos,
    esperado:Number(suma(dist.map((x,i)=>x*BigInt(i))))/Number(tot),cola:cola.toString(),N:tot.toString(),
    fraccion:Number(cola)/Number(tot),distribucion:dist.map(x=>x.toString()),lineas}
}
function analizar(ed){
  return Object.fromEntries(Object.entries(criterios).map(([nombre,fn])=>[nombre,probar(ed,fn)]))
}
const salida={sha256,palabra,D1:analizar(O[0]),D2:analizar(O[1])}
assert.equal(salida.D1.todo530.n,4)
assert.equal(salida.D2.todo530.n,4)

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'ariki530.json'),'utf8')))
  console.log('B12 · ariki530 verificado')
}else console.log(JSON.stringify(salida,null,2))

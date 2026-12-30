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
// B539. Todas las posiciones sentadas, en orden de la transcripcion general.
// No saltar signos inciertos. Solo la posicion posterior por componentes.
function medir(m){
 const sitios=extraer(m).flat().filter(p=>[384,386].includes(p.t.x)).map(p=>{
  const s=p.a[p.i+1],a=p.a[p.i-1]
  return {...p.t,anterior:a?.x??null,despues:s?.x??null,unido:s?.G===p.t.G}
 })
 function tabla(xs){
  return [...new Set(xs.map(t=>t.despues).filter(valido))].sort((x,y)=>x-y).map(k=>({k,
   valores:[384,386].map(n=>xs.filter(t=>t.x===n&&t.despues===k).map(t=>[t.id,t.G,t.unido]))}))
 }
 const contextos=tabla(sitios)
 function prueba(objetivo,quitar){
  const s=sitios.filter(t=>!quitar.includes(t.id.replace(/^Ea9$/,'Er9'))&&valido(t.despues))
  const estratos=[...new Set(s.map(t=>t.id[0]))].sort().map(p=>{
   const u=s.filter(t=>t.id[0]===p)
   const n=u.length,b=u.filter(t=>t.x===386).length,m=u.filter(t=>objetivo.includes(t.despues)).length
   const aciertos=u.filter(t=>objetivo.includes(t.despues)&&t.x===386).length
   function elegir(u,v){
    if(v>u||v<0)return 0
    let z=1
    for(let i=1;i<=v;i++)z=z*(u-i+1)/i
    return z
   }
   const masas=Array.from({length:m+1},(_,j)=>elegir(b,j)*elegir(n-b,m-j)/elegir(n,m))
   return {p,n,b,m,aciertos,masas}
  })
  let dist=[1]
  for(const t of estratos){
   const r=Array(dist.length+t.m).fill(0)
   dist.forEach((x,i)=>t.masas.forEach((y,j)=>r[i+j]+=x*y))
   dist=r
  }
  const casos386=estratos.reduce((s,t)=>s+t.aciertos,0)
  return {objetivo,quitar,estratos,total:estratos.reduce((s,t)=>s+t.m,0),
   casos386,dist,alMenos:dist.slice(casos386).reduce((s,t)=>s+t,0)}
 }
 const pruebas=[[700,710,711],[76]].flatMap(obj=>[[],['Aa7','Er9']].map(q=>prueba(obj,q)))
 const libres=extraer(m).flat().filter(t=>t.t.x===380&&[6,61,64].includes(t.a[t.i+1]?.x)&&t.a[t.i+1]?.G===t.t.G).map(t=>({...t.t,h:t.a[t.i+1].x,despues:t.a[t.i+2]?.x}))
 return {sitios,contextos,pruebas,libres}
}
salida('vecindadGesto',{hash,datos:M.map(medir)})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B465. No entrenar con Aa5. Comparar la coincidencia con todos los giros internos.
function prueba(o){
 const l=capa(o).filter(t=>t.id!=='Aa5')
 const pred={
  fin10:(a)=>a.length>1&&a.at(-1)===10,
  fin10sinRival:a=>a.length>1&&a.at(-1)===10&&!a.some(c=>c===4||c===22),
  simple22:a=>a.join('.')==='22',simple4:a=>a.join('.')==='4',
  simple8:a=>a.join('.')==='8'
 }
 function nombra(k,lineas,radio,pals){
  const casos=[]
  let masa=[1]
  for(const {id,g,filas:f} of lineas){
   const G=g.flatMap((a,j)=>pred[k](a)&&a.every(x=>x&&x!==999)?[j+1]:[])
   if(!G.length)continue
   const n=f.length,centros=G.map(i=>Math.floor((i-.5)*n/g.length))
   const W=f.flatMap((r,i)=>r.voz.some(v=>pals.includes(v))?[i]:[])
   const cerca=Array.from({length:n},(_,i)=>W.some(w=>Math.abs(i-w)<=radio))
   // Desplazar el vector de aciertos. La ventana real nunca cruza los extremos.
   const cuenta=Array.from({length:n},(_,s)=>centros.filter(i=>cerca[(i+s)%n]).length)
   const sig=Array(masa.length+Math.max(...cuenta)).fill(0)
   masa.forEach((m,k)=>{for(const h of cuenta)sig[k+h]+=m/n})
   masa=sig
   casos.push({id,G,W:W.map(i=>f[i].W),centros:centros.map(i=>f[i].W),
    n,real:cuenta[0],espera:cuenta.reduce((a,b)=>a+b,0)/n})
  }
  const suma=fn=>casos.reduce((s,x)=>s+fn(x),0)
  const cola=masa.slice(suma(x=>x.real)).reduce((a,b)=>a+b,0)
  return {k,radio,pals,cola:+cola.toPrecision(6),lineas:casos.length,total:suma(x=>x.G.length),sinVozObjetivo:suma(x=>x.W.length?0:x.G.length),
   real:suma(x=>x.real),espera:+suma(x=>x.espera).toFixed(4),casos:k==='fin10'&&radio===1?casos:undefined,
   piezas:Object.fromEntries(Array.from('ABCE',p=>{
    const c=casos.filter(t=>t.id[0]===p)
    return [p,[c.reduce((a,b)=>a+b.real,0),c.reduce((a,b)=>a+b.G.length,0)]]
   }))}
 }
 const pruebas=Object.keys(pred).flatMap(k=>(k==='simple8'?[[184,427],[174]]:[[176],[176,110]]).flatMap(p=>[0,1].map(r=>nombra(k,l,r,p))))
 const contiguos=[]
 for(const {id,filas:f,g} of capa(o)){
  const voz=f.filter((t,j)=>t.voz.some(x=>[184,427].includes(x))&&(t.voz.includes(6)||f[j+1]?.voz.includes(6))).map(t=>t.W)
  const grupos=g.flatMap((x,i)=>x.join('.')==='8'&&[1,11].includes(g[i+1]?.[0])?[{G:i+1,sig:g[i+1]}]:[])
  if(voz.length||grupos.length)contiguos.push({id,voz,grupos})
 }
 return {pruebas,contiguos}
}
salida('diezCierre',{hash,datos:O.map(prueba)})

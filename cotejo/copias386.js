'use strict'
// B506. Comparación de series enteras, sin usar el recitado ni cruzar líneas.
const {salida}=require('./base.js'),fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg=x=>Number.isInteger(x)&&x>0&&x!==999
function medir(m,neg){
 const pez=x=>[700,710,711].includes(x)||(neg&&x===-700)
 const series=[],figuras=[],todos=[]
 for(const [id,g] of m){
  const a=g.flatMap((v,r)=>(v.length?v:[0]).map((x,c)=>({x,G:r+1,K:c+1})))
  function sitio(i,j){
   const b=a.slice(i,j),G=a[i].G,H=a[j-1].G
   const datos={id,G,K:a[i].K,H,n:j-i,serie:b.map(t=>t.x),grupos:g.slice(G-1,H)}
   return {a,i,j,datos}
  }
  for(let i=0;i<a.length;i++){
   if(leg(a[i].x))todos.push(sitio(i,i+1))
   if(a[i].x===386)figuras.push(sitio(i,i+1))
   if(!pez(a[i].x)||pez(a[i-1]?.x))continue
   let j=i+1
   while(pez(a[j]?.x))j++
   series.push(sitio(i,j))
  }
 }
 function par(x,y){
  if(x.datos.id[0]===y.datos.id[0])return
  const izq=[],der=[]
  for(let i=1;leg(x.a[x.i-i]?.x)&&x.a[x.i-i].x===y.a[y.i-i]?.x;i++)izq.unshift(x.a[x.i-i].x)
  for(let i=0;leg(x.a[x.j+i]?.x)&&x.a[x.j+i].x===y.a[y.j+i]?.x;i++)der.push(x.a[x.j+i].x)
  if(izq.length&&der.length)return {x:x.datos,y:y.datos,izq,der}
 }
 const dobles=series.filter(x=>x.datos.n>1)
 const pares=[]
 for(const x of dobles)for(const y of series){
  if(y.datos.n>1&&series.indexOf(y)<=series.indexOf(x))continue
  const p=par(x,y)
  if(p)pares.push(p)
 }
 const cambios=[],iguales=[],contactos=[]
 if(!neg)for(const x of figuras){
  for(const y of todos){
   if(y.datos.serie[0]===386&&x.datos.id>=y.datos.id)continue
   const p=par(x,y)
   if(p)(y.datos.serie[0]===386?iguales:cambios).push(p)
  }
  for(const s of series)if(s.a===x.a&&(s.j===x.i||s.i===x.j)){
   contactos.push({fig:x.datos,pez:s.datos,orden:s.j===x.i?'antes':'después',mismo:s.j===x.i?s.datos.H===x.datos.G:s.datos.G===x.datos.G})
  }
 }
 const largo=pares.filter(p=>p.izq.length>=2&&p.der.length>=2)
 return {neg,lineas:m.length,series:series.length,multiples:dobles.map(t=>t.datos),pares,
  dosLados:largo.length,...(neg?{}:{n386:figuras.length,cambios,iguales,contactos})}
}
salida('copias386',{hash,datos:M.map(m=>[medir(m,false),medir(m,true)])})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B536. Excluir de antemano las cinco lineas de B535 y Br4 y Br7.
// Comparar en la misma linea y el mismo cuerpo. Dar igual peso a cada estrato.
const fuera=['Br8','Bv2','Aa8','Cb7','Er5','Br4','Br7']
const bases=[200,240,250,300,320,340,380,600,730]
const palabras={rima:[70],oho:[27],moe:[109],mau:[64],rutu:[408,421],tagata:[28],ui:[224]}
function medir(o){
 const L=capa(o),todo=[],pares=[]
 for(const {id,g,filas:f} of L){
  if(fuera.includes(id))continue
  for(const b of bases){
   const sitios=[]
   for(const [i,s] of g.entries())for(const x of s)if(x===b+4||x===b+6){
    const j=Math.floor((i+.5)*f.length/g.length)
    const d={}
    for(const [k,v] of Object.entries(palabras)){
     const dist=f.flatMap((t,n)=>t.voz.some(a=>v.includes(a))?[Math.abs(n-j)]:[])
     d[k]=dist.length?Math.min(...dist):null
    }
    sitios.push({id,G:i+1,b,h:x-b,W:f[j].W,d})
   }
   todo.push(...sitios)
   if(new Set(sitios.map(t=>t.h)).size===2)pares.push({id,b,sitios})
  }
 }
 function score(s,k,r){
  return [4,6].map(h=>{
   const a=s.filter(t=>t.h===h)
   return {n:a.length,c:a.filter(t=>t.d[k]!==null&&t.d[k]<=r).length}
  })
 }
 const tabla=Object.keys(palabras).flatMap(k=>[0,1,2,3].map(r=>{
  const strata=pares.map(({id,b,sitios})=>{
   const [a,c]=score(sitios,k,r)
   return {id,b,delta:c.c/c.n-a.c/a.n}
  })
  return {k,r,todos:score(todo,k,r),comparables:score(pares.flatMap(t=>t.sitios),k,r),
   media:strata.reduce((s,t)=>s+t.delta,0)/strata.length,diferencias:strata.filter(t=>t.delta)}
 }))
 return {lineas:L.length-fuera.length,pares,tabla}
}
salida('verbosGesto',{hash,fuera,bases,palabras,datos:O.map(medir)})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B560. Contraste de forma integrada frente a base y mano explícita.
// Conservar límite de grupo y continuidad de línea. No convertir una en la otra.
const {una}=require('./coberturaCuerpos.json')
function medir(m){
 const sitios=m.flatMap(([id,g])=>{
  const a=g.flatMap((grupo,i)=>(grupo.length?grupo:[0]).map((x,k)=>({x,G:i+1,K:k+1,grupo})))
  function tramo(i,n){
   const extraer=(l,r)=>a.slice(Math.max(0,l),r).map(t=>t.x)
   return {id,G:a[i].G,K:a[i].K,primero:a[i].grupo,ultimo:a[i+n-1].grupo,
    dentro:a[i].G===a[i+n-1].G,izq:extraer(i-3,i),der:extraer(i+n,i+n+3)}
  }
  const ps=[]
  for(let [i,{x}] of a.entries()){
   const y=a[i+1]?.x
   if(una.includes(x-x%10)&&[4,6].includes(x%10))ps.push({...tramo(i,1),b:x-x%10,h:x%10,modo:'integrada'})
   for(let [b,z,modo] of [[x,y,'baseMano'],[y,x,'manoBase']])
    if(una.includes(b)&&[6,64].includes(z))ps.push({...tramo(i,2),b,h:z===6?6:4,modo})
  }
  return ps
 })
 const integradas=sitios.filter(p=>p.modo==='integrada')
 const explicitas=sitios.filter(p=>p.modo!=='integrada')
 function par(p,q){
  const x=p.izq.at(-1),y=p.der[0]
  if(!(x>0&&y>0&&x!==999&&y!==999&&x===q.izq.at(-1)&&y===q.der[0]))return false
  return p.id!==q.id||Math.abs(p.G-q.G)>3
 }
 const casos=explicitas.map(p=>({p,iguales:integradas.filter(q=>q.b===p.b&&par(p,q))}))
 return {n:integradas.length,casos}
}
const {leer}=require('./base.js')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const cotejo=[[0,'Ia14',54],[1,'Ia12',53],[0,'Ia12',70],[1,'Ia14',69]].map(([k,id,G])=>{
 const g=M[k].find(t=>t[0]===id)[1]
 return {k,id,G,grupo:g[G-1],entorno:g.slice(G-4,G+3)}
})
salida('separarMano',{hash,datos:M.map(medir),cotejo,Er1:T.Er1.split('-').slice(5,17)})

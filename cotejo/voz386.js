'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B501. A igualdad de margen, emparejar en orden las dos listas.
// Si el primer par cabe, aparearlo nunca reduce el maximo alcanzable.
function asignar(c,w,r){
 const pares=[]
 for(let i=0,j=0;i<c.length&&j<w.length;){
  if(c[i]<w[j]-r)i++
  else if(w[j]<c[i]-r)j++
  else pares.push([i++,w[j++]])
 }
 return pares
}
function producto(a,b){
 const c=Array(a.length+b.length-1).fill(0)
 a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y))
 return c
}
function medir(o,n,p,r,modo='base'){
 const casos=[]
 let d=[1]
 for(const {id,g,filas:f} of capa(o)){
  if(['Aa7','Er9'].includes(id)||modo==='sinAa6'&&id==='Aa6')continue
  const G=g.flatMap((a,i)=>{
   if(id==='Aa6'&&i===g.length-1&&['seis','cambio'].includes(modo))return []
   if(id==='Aa8'&&i===g.length-2&&['ocho','cambio'].includes(modo)){
    assert.ok(a.includes(746))
    return [i+1]
   }
   return a.includes(n)?[i+1]:[]
  })
  if(!G.length)continue
  const c=G.map(j=>Math.floor((j-.5)*f.length/g.length))
  const w=f.flatMap((t,j)=>t.voz.includes(p)?[j]:[])
  const pares=asignar(c,w,r)
  const hist=Array(G.length+1).fill(0)
  for(let k=0;k<f.length;k++){
   const u=w.map(v=>(v+k)%f.length).sort((a,b)=>a-b)
   hist[asignar(c,u,r).length]++
  }
  d=producto(d,hist.map(x=>x/f.length))
  casos.push({id,G,centros:c.map(i=>f[i].W),todos:w.map(i=>f[i].W),
   pares:pares.map(([i,j])=>[G[i],f[j].W]),hist})
 }
 const sitios=casos.flatMap(t=>t.G).length,k=casos.flatMap(t=>t.pares).length
 assert.ok(Math.abs(1-d.reduce((a,b)=>a+b,0))<1e-8)
 const media=d.reduce((a,b,i)=>a+b*i,0)
 return {n,p,r,modo,sitios,k,media,cola:d.slice(k).reduce((a,b)=>a+b,0),
  ...(r===2&&n===386&&modo==='base'?{casos}:{})}
}
function analizar(o){
 return [28,109].flatMap(p=>[386,200,206,380,381,385,746,670].flatMap(n=>
  [0,1,2,3].map(r=>medir(o,n,p,r))).concat(['seis','ocho','cambio','sinAa6'].map(m=>medir(o,386,p,2,m))))
}
assert.deepEqual(asignar([0,2],[1],2),[[0,1]])
salida('voz386',{hash,datos:O.map(analizar)})

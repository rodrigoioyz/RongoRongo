'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// Dos listas ordenadas de centros. La pareja admisible mas temprana
// no perjudica a ninguna posterior. Nunca se reutiliza un segmento.
function asignar(c,w,r){
 let j=0
 const pares=[]
 for(let i=0;i<c.length;i++){
  while(j<w.length&&w[j]<c[i]-r)j++
  if(j<w.length&&w[j]<=c[i]+r)pares.push([i,w[j++]])
 }
 return pares
}
function combinar(a,b){
 const v=Array(a.length+b.length-1).fill(0)
 a.forEach((p,i)=>b.forEach((q,j)=>v[i+j]+=p*q))
 return v
}
function analizar(o){
 const l=capa(o).filter(t=>!['Aa7','Cb14'].includes(t.id))
 function medir(n,p,r,modo,omitir=''){
  const filas=[]
  let dist=[1]
  for(const {id,g,filas:f} of l){
   if(omitir&&id.startsWith(omitir))continue
   if(modo!=='cal'&&/^Ca[678]$/.test(id))continue
   const cerca=(i)=>g.some((a,j)=>Math.abs(j-i)<=2&&[700,710,711].some(x=>x!==n&&a.includes(x)))
   const G=g.flatMap((a,i)=>a.includes(n)&&(modo!=='aislado'||!cerca(i))?[i+1]:[])
   if(!G.length)continue
   const c=G.map(i=>Math.floor((i-.5)*f.length/g.length))
   const w=f.flatMap((t,i)=>t.voz.includes(p)?[i]:[])
   const pares=asignar(c,w,r).map(([i,j])=>[G[i],f[j].W])
   const hist=Array(G.length+1).fill(0)
   for(let s=0;s<f.length;s++){
    const u=w.map(x=>(x+s)%f.length).sort((a,b)=>a-b)
    hist[asignar(c,u,r).length]++
   }
   dist=combinar(dist,hist.map(v=>v/f.length))
   filas.push({id,G,centros:c.map(i=>f[i].W),W:w.map(i=>f[i].W),pares})
  }
  const grupos=filas.flatMap(t=>t.G).length,aciertos=filas.flatMap(t=>t.pares).length
  const media=dist.reduce((s,t,i)=>s+i*t,0),cola=dist.slice(aciertos).reduce((a,b)=>a+b,0)
  assert.ok(Math.abs(1-dist.reduce((a,b)=>a+b,0))<1e-8)
  return {n,p,r,modo,omitir,grupos,aciertos,media,cola,lineas:filas.length,conAcierto:filas.filter(t=>t.pares.length).length,
   ...(modo==='base'&&r===2?{filas}:{})}
 }
 return [710,711].flatMap(n=>[169,434].flatMap(p=>['base','cal','aislado'].flatMap(m=>[0,1,2,3].map(r=>medir(n,p,r,m))))).concat(['A','B','C','E'].map(k=>medir(711,169,2,'retiro',k)))
}
assert.deepEqual(asignar([3,4],[4],1),[[0,4]])
assert.deepEqual(asignar([2,3,4],[1,4],1),[[0,1],[1,4]])
salida('vozIka',{hash,datos:O.map(analizar)})

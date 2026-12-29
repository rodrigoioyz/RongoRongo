// B40. node baston/anclasBv8.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src=fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const simple=(g,x)=>g?.length===1 && g[0]===x
const igual=(a,b)=>a&&b&&a.join('.')===b.join('.')
const idx=(a,p)=>a.flatMap((v,i)=>p(v,i)?[i+1]:[])
const [raa,ua,kava,henua]=[174,227,178,6]
const lector=(a,s)=>idx(a,v=>v.includes(s))
const marca=(a,x)=>idx(a,v=>simple(v,x))
const rec=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const tachada=[131,16,190,72,3,178] // Barthel 1958 p. 180, anotación de la p. 140 del cuaderno
function grafia(g){
 const sol=marca(g,8)
 const par=idx(g,(a,i)=>simple(a,54)&&simple(g[i+2],54))
 const ter=par.filter(j=>simple(g[j],165))
 const tramo=sol.filter(p=>ter.includes(p+3))
 const doble=sol.filter(p=>simple(g[p],53)&&sol.includes(p+2))
 return {sol,par,ter,tramo,doble}
}
function voz(w){
 const sol=lector(w,raa)
 const par=idx(w,(a,i)=>a.includes(kava)&&w[i+2]?.includes(kava))
 const rep=par.filter(j=>igual(w[j-1],w[j+1]))
 const ter=rep.filter(j=>w[j].includes(henua))
 const tramo=sol.filter(p=>ter.includes(p+3))
 const extra=sol.filter(p=>ter.includes(p+4))
 const doble=sol.filter(p=>w[p]?.includes(ua)&&sol.includes(p+2))
 return {sol,par,rep,ter,tramo,extra,doble}
}
function registro(filas,fn){
 const dic={}
 for(const [l,a] of filas){
  for(const [k,lista] of Object.entries(fn(a))){
   if(!dic[k])dic[k]=[]
   for(const j of lista)dic[k].push(l+'#'+j)
  }
 }
 const {sol,...otros}=dic
 return {nSol:sol.length,...otros}
}
// Todos los encajes en una línea, incluida la posibilidad de una posición
// vocal adicional entre las dos anclas. Los dos interiores se tapan al buscar.
function encajes(o,omitir){
 const lista=[]
 for(const [l,w,g] of o){
  const gra=grafia(g)
  const W=idx(w,(_,i)=>!(omitir&&l==='Bv8'&&i===41))
  const oral=voz(W.map(j=>w[j-1]))
  for(const a of gra.tramo){
   for(const b of oral.sol){
    for(const c of oral.ter){
     if(![3,4].includes(c-b))continue
     const interiores=W.slice(b,c-1)
     const izquierda=W.slice(Math.max(0,b-3),b-1)
     for(const saltar of interiores.length===2?[null]:interiores){
      const [i,j]=interiores.filter(q=>q!==saltar)
      lista.push({l,anclasG:[a,a+3,a+4,a+5],anclasW:[W[b-1],W[c-1],W[c],W[c+1]],
       saltar,interiores:[[a+1,g[a],i,w[i-1]],[a+2,g[a+1],j,w[j-1]]],izquierda})
     }
    }
   }
  }
 }
 return lista
}
// ¿Suelen acompañarse las anclas en otras líneas? Como en B32,
// emparejar una sola vez en orden. Giro completo dentro de cada línea.
function cobertura(o,x,y){
 const filas=[]
 for(const [l,w,g] of o){
  if(['Bv8','Bv11'].includes(l))continue
  const a=marca(g,x).map(j=>1+Math.floor((j-.5)*w.length/g.length))
  if(!a.length)continue
  const b=lector(w,y)
  let suma=0,obs=0
  for(let k=0;k<w.length;k++){
   const r=b.map(j=>1+(j-1+k)%w.length).sort((m,n)=>m-n)
   let p=0,n=0
   for(const v of a){
    while(p<r.length&&r[p]<v-2)p++
    if(p<r.length&&r[p]<=v+2){p++;n++}
   }
   if(k===0)obs=n
   suma+=n
  }
  filas.push({l,n:a.length,obs,media:suma/w.length})
 }
 const sum=k=>filas.reduce((s,f)=>s+f[k],0)
 return {x,y,n:sum('n'),obs:sum('obs'),media:sum('media'),filas}
}
function medir(o,m){
 const [,w,g]=o.find(([l])=>l==='Bv8')
 assert.deepEqual(w[41],tachada)
 const gra=grafia(g),oral=voz(w)
 const tachadaFuera=w.filter((_,i)=>i!==41)
 const sin42=encajes(o,true),con42=encajes(o,false)
 const ventana=rec(11,i=>[21+i,g[20+i]])
 const pasaje=rec(13,i=>[35+i,w[34+i]])
 const previas=[37,38,39,40].map(saltar=>{
  const vocales=[37,38,39,40].filter(j=>j!==saltar)
  return {saltar,pares:vocales.map((j,i)=>[23+i,j]),g25ConHenua:vocales[2]&&w[vocales[2]-1].includes(henua)}
 })
 const centro=(w,g,i)=>1+Math.floor((i-.5)*w.length/g.length)
 const proyeccion=[24,28].map(i=>[i,centro(w,g,i),centro(tachadaFuera,g,i)])
 return {gra,oral,ventana,pasaje,proyeccion,previas,sin42,con42,
  G:registro(o.map(([l,w,g])=>[l,g]),grafia),M:registro(m,grafia),
  W:registro(o.map(([l,w])=>[l,w]),voz),
  Wsin42:registro(o.map(([l,w])=>[l,l==='Bv8'?tachadaFuera:w]),voz),
  contraste:[[8,raa],[54,kava],[165,henua],[1,henua],[53,ua],[22,362]].map(([x,y])=>cobertura(o,x,y))}
}
const datos={sha256,ediciones:O.map((o,i)=>medir(o,M[i]))}
for(const d of datos.ediciones){
 assert.deepEqual(d.gra.sol,[26,37,39])
 assert.deepEqual(d.oral.sol,[41,55,57])
 assert.equal(d.sin42.length,1)
 assert.deepEqual(d.sin42[0].interiores.map(([g,x,w])=>[g,x,w]),[[27,[22],43],[28,[16],44]])
 assert.deepEqual(d.con42.map(f=>f.interiores[1][2]),[44,44,43])
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(JSON.parse(JSON.stringify(datos)),JSON.parse(fs.readFileSync(path.join(__dirname,'anclasBv8.json'),'utf8')))
 console.log('OK anclasBv8.json')
} else console.log(JSON.stringify(datos,null,2))

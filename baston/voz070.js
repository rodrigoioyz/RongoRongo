// B47. node baston/voz070.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}

const otros=[24,28,154,156,167]
const inicia=g=>leg(g)&&g.length===2&&g[0]!==76&&g[1]===76
function contar(a,b,r){
 const pares=[]
 let j=0
 for(const {i,p} of a){
  while(j<b.length&&b[j]<p-r)j++
  if(j<b.length&&b[j]<=p+r)pares.push([i,b[j++]])
 }
 return pares
}
function test(ed,tipo,filtrar,r){
 const filas=[]
 let hist=[1n]
 for(const [l,W,G] of ed){
  if(l==='Bv11'||l[0]==='C')continue
  const b=W.flatMap((w,i)=>w.includes(111)?[i+1]:[])
  const a=[]
  for(const [j,g] of G.entries()){
   if(!g.includes(70))continue
   if(tipo==='simple'&&g.length!==1||tipo==='compuesto'&&g.length===1)continue
   const V=[-2,-1,0,1,2].map(k=>G[j+k])
   if(filtrar&&(!V.every(leg)||V.some(x=>x.some(c=>otros.includes(c)))))continue
   a.push({i:j+1,p:Math.floor((j+.5)*W.length/G.length)+1,grupo:txt(g)})
  }
  if(!a.length)continue
  const xs=W.map((w,k)=>contar(a,b.map(x=>1+(x+k-1)%W.length).sort((x,y)=>x-y),r).length)
  const t=Array(hist.length+Math.max(...xs)).fill(0n)
  for(let i=0;i<hist.length;i++)for(const x of xs)t[i+x]+=hist[i]
  hist=t
  filas.push({l,a,b,pares:contar(a,b,r),media:xs.reduce((s,u)=>s+u,0)/W.length})
 }
 const n=filas.reduce((s,f)=>s+f.a.length,0),hits=filas.reduce((s,f)=>s+f.pares.length,0)
 const total=hist.reduce((a,b)=>a+b,0n),cola=hist.slice(hits).reduce((a,b)=>a+b,0n)
 const piezas={}
 for(const f of filas){
  const a=piezas[f.l[0]]??=[0,0]
  a[0]+=f.pares.length
  a[1]+=f.a.length
 }
 return {tipo,filtrar,r,n,hits,lineas:filas.length,conVoz:filas.filter(f=>f.b.length).length,
  media:filas.reduce((s,f)=>s+f.media,0),cola:String(cola),total:String(total),
  proporcion:Number(cola)/Number(total),piezas,filas:r===2?filas:undefined}
}
function entornos(ed){
 const r=[]
 for(const [l,G] of ed)for(const [i,g] of G.entries()){
  if(txt(g)!=='070'||!inicia(G[i-1]))continue
  r.push({l,g:i+1,previo:txt(G[i-2]),centro:txt(G[i-1])})
 }
 return r
}
function medir(ed,j){
 const fuera=ed.filter(([l])=>l!=='Bv11'&&l[0]!=='C')
 const voz=fuera.filter(([l,W])=>W.some(w=>w.includes(111)))
 const pruebas=['simple','compuesto','todos'].flatMap(t=>[false,true].flatMap(f=>[2,1,0].map(r=>test(ed,t,f,r))))
 return {nFuera:fuera.length,conVai:voz.length,lineasSinSimple:voz.filter(([,w,g])=>!g.some(x=>txt(x)==='070')).map(([l])=>l),
  pruebas,enM:entornos(M[j]),enO:entornos(ed.map(([l,w,g])=>[l,g]))}
}
const [D1,D2]=O.map(medir)
emitir('voz070.json',{sha256,otros,D1,D2})

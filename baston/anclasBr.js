// B34. node baston/anclasBr.js [--verificar]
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

const tiene=(w,t)=>Boolean(w?.includes(t))
function examinar(ed){
 let tres=[],cinco=[]
 for(const [l,W,G] of ed){
  let p=[],q=[]
  for(let i=1;i<G.length-1;i++){
    if(txt(G[i])==='022'&&['430','048'].includes(txt(G[i+1])))p.push([i,txt(G[i-1]),txt(G[i+1])])
  }
  for(let j=1;j<W.length-1;j++){
    if(tiene(W[j],46)&&tiene(W[j+1],44))q.push([j,W[j-1]])
  }
  if(p.length||q.length)tres.push({l,p,q})
  // Los tres extremos son el único anclaje, no se exige nada dentro.
  for(let [g,w] of [[430,44],[48,44],[203,87]]){
    let a=[],b=[]
    for(let i=0;i+4<G.length;i++){
     if([0,2,4].every(k=>G[i+k]+''===String(g)))a.push([i+1,txt(G[i+1]),txt(G[i+3])])
    }
    for(let j=0;j+4<W.length;j++){
     if([0,2,4].every(k=>tiene(W[j+k],w)))b.push([j+1,W[j+1],W[j+3]])
    }
    if(a.length||b.length)cinco.push({l,g,w,a,b})
  }
 }
 return {tres,cinco}
}
function grafia(ed){
 let inicios=[]
 for(let [l,G] of ed)for(let [i,g] of G.entries()){
  if(txt(g)==='017'&&txt(G[i+1])==='022'&&['430','048'].includes(txt(G[i+2])))inicios.push([l,i+1,txt(G[i+2])])
 }
 return inicios
}
const [D1,D2]=O.map(examinar)
emitir('anclasBr.json',{sha256,D1,D2,enM:M.map(grafia)})

// B45. node baston/dosLunas.js [--verificar]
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

const luna=g=>['040','041'].includes(txt(g))
function grafica(ed){
 const trios=[],todos=[],inv=[]
 let n=0,con17=0
 for(const [l,G] of ed)for(let i=0;i<G.length-2;i++){
  const a=G[i],b=G[i+1],c=G[i+2]
  const fila=[l,i+1,txt(a),txt(b),txt(c)]
  if(txt(b)==='325'&&luna(c))trios.push(fila)
  if(luna(a)&&txt(b)==='325')inv.push(fila)
  if(luna(c)&&leg(a)&&leg(b)){
    n++
    if(txt(a)==='017'){todos.push(fila);con17++}
  }
 }
 return {trios,inv,n,con17,todos}
}
function voz(ed){
 const lugares=[],inversos=[],otras=[],lectura=[]
 for(const [l,W] of ed){
  for(const [i,w] of W.entries()){
   if(w.includes(77)&&i>=2){
    const t=W[i-2]
    lugares.push([l,i-1,t,W[i-1],w])
    if(t.some(v=>[45,73,86].includes(v)))otras.push([l,i-1,t])
   }
   if(w.includes(77)&&W[i+2]?.includes(86))inversos.push([l,i+1,w,W[i+1],W[i+2]])
  }
  if(['Ca9','Cb14'].includes(l))lectura.push({l,lunas:W.flatMap((t,i)=>t.includes(77)?[i+1]:[]),
    kotia:W.flatMap((t,i)=>t.includes(86)?[i+1]:[])})
 }
 return {n:lugares.length,kotia:lugares.filter(r=>r[2].includes(86)),inversos,otras,lectura,
  renglones:lugares.filter(r=>['Ca9','Cb14'].includes(r[0])),
  todos:lugares.map(r=>r.slice(0,2))}
}
// Control posterior. La distancia tiene signo desde 016/017 o la forma de voz.
// No se eliminan las distinciones 040/041 en la salida.
function distancias(ed){
 const grafia=[],voz=[]
 for(const [l,W,G] of ed){
  for(const [i,x] of G.entries())if(x.some(t=>t===16||t===17)){
   for(const k of [-3,-2,-1,1,2,3])if(luna(G[i+k])){
    grafia.push({l,g:i+1,grupo:txt(x),d:k,luna:txt(G[i+k]),legible:G.slice(i+Math.min(k,0),i+1+Math.max(0,k)).every(leg)})
   }
  }
  for(const [i,a] of W.entries())for(const t of [45,86,73])if(a.includes(t)){
   for(const k of [-3,-2,-1,1,2,3])if(W[i+k]?.includes(77))voz.push({l,w:i+1,t,d:k})
  }
 }
 return {grafia,voz}
}
function medir(ed,j){
 const Ogra=ed.map(([l,w,g])=>[l,g])
 const inicios=g=>g.flatMap((r,i)=>luna(r)&&i>=2&&leg(g[i-2])&&leg(g[i-1])?[i+1]:[])
 const control=ed.filter(([l])=>['Ca9','Cb14'].includes(l)).map(([l,w,g])=>{
  const pg=inicios(g)
  const pw=w.flatMap((r,i)=>i>=2&&r.includes(77)?[i+1]:[])
  const posibles=pg.flatMap(i=>pw.map(k=>[i,k,i-2,txt(g[i-3]),k-2,w[k-3]]))
  return {l,pg,pw,posibles}
 })
 return {distancias:distancias(ed),M:grafica(M[j]),O:grafica(Ogra),control}
}
const oral=voz(O[0])
assert.deepEqual(oral,voz(O[1]))
const [D1,D2]=O.map(medir)
emitir('dosLunas.json',{sha256,oral,D1,D2})

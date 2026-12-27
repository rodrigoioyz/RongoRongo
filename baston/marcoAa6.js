// B43. node baston/marcoAa6.js [--verificar]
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

const voz=(W,t)=>W.flatMap((w,j)=>t.every(x=>w.includes(x))?[j+1]:[])
const signo=(G,t)=>G.flatMap((g,i)=>txt(g)===t?[i+1]:[])
const pares=(A,B)=>A.flatMap(a=>B.filter(b=>b>a).map(b=>[a,b,b-a]))
function marcos(R,A,B){
 return R.flatMap(([l,t])=>pares(A(t),B(t)).map(p=>[l,...p]))
}
const simple=x=>G=>signo(G,x)
const oral=(...t)=>W=>voz(W,t)
function medir(ed,j){
 const g=marcos(M[j],simple('007'),simple('209'))
 const rev=marcos(M[j],simple('209'),simple('007'))
 const v=marcos(ed,oral(194),oral(202,345))
 const basico=marcos(ed,oral(194),oral(202))
 const [,W,G]=ed.find(r=>r[0]==='Aa6')
 const gi=signo(G,'007')[0],wi=voz(W,[194])[0]
 assert.equal(signo(G,'209')[0]-gi,4)
 const tramos=Array.from({length:5},(_,k)=>[gi+k,txt(G[gi-1+k]),wi+k,W[wi-1+k]])
 const otros=ed.filter(([l])=>l!=='Bv11'&&l!=='Aa6')
 function control(x,t){
  const detalle=[]
  for(const [l,w,r] of otros){
   const a=signo(r,x).map(i=>1+Math.floor((i-.5)*w.length/r.length))
   if(!a.length)continue
   const b=voz(w,t)
   const giros=w.map((_,k)=>{
    const c=b.map(z=>1+(z-1+k)%w.length).sort((p,q)=>p-q)
    let h=0,n=0
    for(const z of a){
     while(h<c.length&&c[h]<z-2)h++
     if(h<c.length&&c[h]<=z+2){n++;h++}
    }
    return n
   })
   detalle.push({l,a,b,n:giros[0],media:giros.reduce((x,y)=>x+y,0)/w.length})
  }
  return {x,t,total:detalle.reduce((s,r)=>s+r.a.length,0),aciertos:detalle.reduce((s,r)=>s+r.n,0),
   media:detalle.reduce((s,r)=>s+r.media,0),detalle}
 }
 // Dirección inversa: desde cada segmento oral buscar si la línea entera
 // contiene al menos un grupo con 016 o 017. Dar localización solo para inspección.
 const inverso=[]
 for(const [l,w,r] of ed){
  if(l==='Bv11')continue
  const signos=r.flatMap((x,i)=>x.some(v=>v===16||v===17)?[[i+1,txt(x)]]:[])
  w.forEach((a,i)=>{
   const formas=[45,86,73].filter(t=>a.includes(t))
   if(!formas.length)return
   const p=Math.floor((i+.5)*r.length/w.length)
   inverso.push({l,w:i+1,formas,henua:a.includes(6),signos,
    centro:p+1,entorno:r.slice(Math.max(0,p-2),p+3).map(txt)})
  })
 }
 return {g,rev,v,basico,tramos,referencias:[control('007',[194]),control('209',[202,345]),control('209',[202])],inverso}
}
const [D1,D2]=O.map(medir)
emitir('marcoAa6.json',{sha256,D1,D2})

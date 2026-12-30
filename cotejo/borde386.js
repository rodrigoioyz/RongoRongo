'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B509. El final se localiza con luna y ave, sin pedir ika ni un numeral.
function medir(o){
 const L=capa(o),reglas=[]
 for(const aves of [[400],[400,600]])for(let d=1;d<=7;d++){
  const graf=[],voz=[],sitios=[]
  for(const {id,g,filas:f} of L){
   const G=g.flatMap((q,i)=>q.includes(41)&&g[i+d]?.some(x=>aves.includes(x))?[i]:[])
   const W=f.flatMap((q,i)=>q.voz.includes(77)&&f[i+d]?.voz.includes(40)?[i]:[])
   if(G.length)graf.push({id,G:G.map(i=>i+1)})
   if(W.length)voz.push({id,W:W.map(i=>f[i].W)})
   for(const i of G)for(const j of W)sitios.push({id,G:i+1,W:f[j].W,
    ...(d===4?{tramo:g.slice(i,i+d+1),oral:f.slice(j,j+d+1),
      resto:g.slice(i+d+1),final:f.slice(j+d+1)}:{})})
  }
  reglas.push({aves,d,graf,voz,sitios})
 }
 // Fuera de Bv9, el segundo componente 065 ¿suele recibir hokohuki?
 const av65=[],todos65=[],vecinos=[]
 for(const {id,g,filas:f} of L){
  if(id==='Bv9')continue
  for(const [i,q] of g.entries()){
   const c=Math.floor((i+.5)*f.length/g.length)
   const w=f.slice(Math.max(0,c-2),c+3)
   const t={id,G:i+1,q,centro:f[c].W,hokohuki:w.filter(r=>r.voz.includes(176)).map(r=>r.W)}
   if(q.includes(65)){
    todos65.push(t)
    if(q.some(x=>x===600||x===400))av65.push({...t,manu:w.filter(r=>r.voz.includes(40)).map(r=>r.W)})
   }
  }
 }
 for(const [x,y] of [[41,77],[400,40],[600,40],[65,176]]){
  let total=0,cerca=0,media=0
  for(const {id,g,filas:f} of L){
   if(id==='Bv9')continue
   const W=f.flatMap((t,i)=>t.voz.includes(y)?[i]:[])
   for(const [i,q] of g.entries())if(q.includes(x)){
    total++
    const c=Math.floor((i+.5)*f.length/g.length)
    for(let k=0;k<f.length;k++)if(W.some(j=>Math.abs((j+k)%f.length-c)<=2)){
     if(k===0)cerca++
     media+=1/f.length
    }
   }
  }
  vecinos.push({x,y,total,cerca,media:Number(media.toFixed(4))})
 }
 return {reglas,vecinos,av65,todos65}
}
salida('borde386',{hash,datos:O.map(medir)})

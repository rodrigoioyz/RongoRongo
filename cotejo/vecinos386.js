'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B513. Cambia la longitud de X antes de YY. Se miran renglones
// vecinos de una cara. Sin usar en la selección X, Y o palabras concretas.
const leg=x=>Number.isInteger(x)&&x>0&&x!==999
function medir(o){
 const L=capa(o),sitios=[],pares=[],lecturas=[]
 for(const {id,g,filas:f} of L){
  let r=[]
  for(let i=0;i<g.length;){
   const q=g[i]
   let j=i+1
   while(j<g.length&&g[j].join('.')===q.join('.'))j++
   r.push({G:i+1,x:q,n:j-i})
   i=j
  }
  for(let i=1;i<r.length;i++){
   const a=r[i-1],b=r[i]
   if(b.n<2||a.x.length!==1||b.x.length!==1||!leg(a.x[0])||!leg(b.x[0]))continue
   sitios.push({id,G:a.G,X:a.x[0],Y:b.x[0],n:a.n,m:b.n})
  }
  const voz=f.flatMap((t,i)=>t.voz.includes(23)&&f[i+1]?.voz.includes(148)?[
    {W:t.W,siguiente:f[i+1].W,v:t.voz,u:f[i+1].voz}]:[])
  const G=r.filter(t=>t.x.join('.')==='730'&&t.n>=2)
  if(G.length||voz.length)lecturas.push({id,G,previos:G.map(t=>g.slice(Math.max(0,t.G-3),t.G-1)),voz})
 }
 for(const a of sitios)for(const b of sitios){
  if(a.id.slice(0,2)!==b.id.slice(0,2)||+a.id.slice(2)+1!==+b.id.slice(2))continue
  if(a.X===b.X&&a.Y===b.Y&&a.n!==b.n&&a.m===b.m)pares.push([a,b])
 }
 const otros=[]
 for(const {id,g,filas:f} of L)if(!['Ca4','Ca5'].includes(id)){
  const candidatos=g.flatMap((s,i)=>s.includes(91)?[i+1]:[])
  const menciones=f.filter(t=>t.voz.includes(23))
  if(candidatos.length||menciones.length)otros.push({id,candidatos,menciones,
   doble:candidatos.filter((v,i)=>g[v-1].join('.')==='91'&&g[v]?.join('.')==='91'&&g[v-2]?.join('.')!=='91'&&g[v+1]?.join('.')!=='91')})
 }
 return {sitios,pares,lecturas,otros}
}
salida('vecinos386',{hash,datos:O.map(medir)})

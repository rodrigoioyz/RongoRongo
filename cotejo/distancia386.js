'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B512. Distancia entre rachas y entre menciones, sin usar los extremos
// de la línea ni ajustar por las palabras intermedias, la acción o el numeral.
function medir(o,porGrupos){
 const filas=[]
 for(const {id,g,filas:f} of capa(o)){
  const pez=x=>[700,710,711].includes(x)
  const a=g.flatMap((q,j)=>(q.length?q:[0]).map(x=>({x,G:j+1})))
  const r=[]
  for(let i=0;i<a.length;i++)if(pez(a[i].x)){
   let h=i+1
   while(pez(a[h]?.x))h++
   r.push({i,h,G:a[i].G,H:a[h-1].G,x:a.slice(i,h).map(t=>t.x)})
   i=h-1
  }
  const v=f.flatMap(({W,voz},i)=>{
   const palabras=[169,136].filter(y=>voz.includes(y))
   return palabras.length?[{W,i,palabras,voz}]:[]
  })
  const graf=[],oral=[]
  for(let j=1;j<r.length;j++){
   const b=r[j-1],c=r[j],medio=a.slice(b.h,c.i).map(t=>t.x)
   const n=porGrupos?c.G-b.H-1:medio.length
   if(n<=0||medio.some(x=>!Number.isInteger(x)||x<=0||x===999))continue
   graf.push({G:[b.G,c.G],fin:[b.H,c.H],x:[b.x,c.x],medio,n})
  }
  for(let j=1;j<v.length;j++){
   const b=v[j-1],c=v[j],n=c.i-b.i-1
   if(n<=0)continue
   oral.push({W:[b.W,c.W],palabras:[b.palabras,c.palabras],n,
    igual:b.palabras.some(y=>c.palabras.includes(y)),voz:[b.voz,c.voz]})
  }
  const pares=[]
  for(const [i,b] of graf.entries())for(const [j,c] of oral.entries())if(b.n===c.n)
   pares.push({i,j,igual:c.igual,mismaFigura:new Set(b.x.flat()).size===1})
  if(graf.length||oral.length)filas.push({id,graf,oral,pares})
 }
 return {porGrupos,filas}
}
salida('distancia386',{hash,datos:O.map(o=>[medir(o,false),medir(o,true)])})

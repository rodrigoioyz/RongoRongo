'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B518-519. Leer en el orden de Metoro antes de consultar los dibujos.
function medir(o){
 const L=capa(o),acciones=[],cantidades=[],contactos=[],vecinos=[]
 for(const {id,g,filas:f} of L){
  const z=[]
  for(const [i,t] of f.entries()){
   const v=t.voz,p=v.indexOf(434),q=v.indexOf(169)
   if(p!==-1&&q>p){
    const entre=v.slice(p+1,q)
    acciones.push({id,W:t.W,v,i:entre.includes(2),inicia:[155,16].includes(v[0])&&p===1,
     breve:v.length===2,hau:v[p-1]===66,sigue:f[i+1]?.voz})
   }
   const nombres=v.flatMap((x,j)=>[136,148,169].includes(x)?[j]:[])
   for(const a of nombres)for(const [b,x] of v.entries()){
    const separada=x===7&&[8,336].includes(v[b+1])
    if(!separada&&![345,348].includes(x))continue
    const fin=separada?b+2:b+1
    cantidades.push({id,W:t.W,v,nombre:v[a],cifra:v.slice(b,fin),antes:b<a,entre:b<a?v.slice(fin,a):v.slice(a+1,b)})
   }
   z.push(...v.map(x=>({x,W:t.W})))
  }
  for(let i=1;i<z.length;i++){
   const a=z[i-1],b=z[i]
   if(!((a.x===28&&b.x===169)||(a.x===169&&b.x===28)))continue
   contactos.push({id,a,b,frases:f.filter(t=>t.W===a.W||t.W===b.W)})
  }
  for(let i=0;i<g.length-1;i++){
   const a=g[i],b=g[i+1]
   if(a.length!==1||b.length!==1)continue
   if((a[0]===700&&b[0]>=200&&b[0]<400)||(b[0]===700&&a[0]>=200&&a[0]<400)){
    vecinos.push({id,G:i+1,par:[a[0],b[0]],orden:contactos.filter(t=>t.id===id&&((t.a.x===169)===(a[0]===700)))})
   }
  }
 }
 return {acciones,cantidades,contactos,vecinos}
}
salida('alcance386',{hash,datos:O.map(medir)})

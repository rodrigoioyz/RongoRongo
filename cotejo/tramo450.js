'use strict'
// Solo grupos escritos. No se carga ninguna alineación ni se invierten las líneas.
const {leer,salida}=require('./base')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const texto=Object.entries(T).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(t=>
 t.split(/[.:;']/).map(u=>/^\d+[A-Za-z]*$/.test(u)?parseInt(u,10):0))])
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
require('node:assert/strict').equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [m]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const matrices=[texto,...m]
const plano=g=>g.flatMap((a,i)=>a.map(x=>({x,G:i+1})))
const falta=x=>!x||x===999
function extraer(m,extender=false){
 const r=[]
 for(const [id,g] of m){
  const z=plano(g),n=z.length
  if(extender){
   const d=id.match(/^(.*?\D)0*(\d+)$/),b=d&&m.find(([s])=>s===d[1]+(+d[2]+1))
   if(b)z.push(...plano(b[1]).map(t=>({...t,linea:b[0]})))
  }
  const inicio=i=>z[i]?.x===450&&z[i+1]?.x===52
  for(let i=0;i+1<n;i++){
   if(!inicio(i))continue
   let j=i+2
   while(j<z.length&&!inicio(j)&&z[j].x!==752&&!falta(z[j].x))j++
   const fin=j===z.length?'fin':inicio(j)?'reinicio':z[j].x===752?'752':'duda'
   const interior=z.slice(i+2,j)
   const firma=interior.filter(t=>[99,522,605,7].includes(t.x)).map(t=>t.x)
   r.push({id,G:z[i].G,fin,siguiente:z[j]?.linea,limite:z[j]?.G,firma,interior:interior.map(t=>t.x),
    letras:m===texto?T[id].split('-').slice(z[i].G-1,Math.min(z[j]?.linea?g.length:(z[j]?.G||g.length),g.length)):undefined})
  }
 }
 return r
}
function previos(m){
 return m.flatMap(([id,g])=>g.flatMap((s,i)=>{
  if(!['670,3','3,670','671,3','3,671'].includes(s.join()))return []
  return [{id,G:i+1,previo:s,despues:g[i+1],alrededor:g.slice(Math.max(0,i-1),i+4)}]
 }))
}
module.exports={matrices,plano,falta,T}
if(require.main===module)salida('tramo450',{datos:matrices.map(m=>({lineas:m.length,
 tramos:extraer(m),conSiguiente:extraer(m,true),previos:previos(m)}))})

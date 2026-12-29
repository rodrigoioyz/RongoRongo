'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B567. Solo se seleccionan los vecinos. Las secuencias centrales no se leen
// hasta que ambas búsquedas, una por cada canal, han terminado.
const tiene=(a,b)=>a.some((x,i)=>b.every((v,k)=>v===a[i+k]))
const pistas=[
 {nombre:'B',g:[[60],[755],[600],null,[22,600],[60]],w:[[209,27],[108,110],[39,3,40],null,[176],[39,3,40],[209,27]],hueco:0},
 {nombre:'Ca',g:[[60],null,null,[88]],w:[[209],null,null,[46,72]],hueco:2},
 {nombre:'Ev',g:[[74],null],w:[[282],null],fin:true,hueco:1},
 {nombre:'Er',g:[[74],null,[1],[5]],w:[[685],[6],[66,189]],fin:true,hueco:1},
 {nombre:'Aa',g:[null,[41],[2],[22,200,91],null],w:[null,[77],null,[176],null,null],fin:true,hueco:0},
 {nombre:'Cb',g:[[1],[86],null,null,[86],null,[86]],w:[[6],[46],null,null,[46],null,[46]],hueco:2}
]
function medir(o){
 const L=capa(o)
 function todos(r,esVoz){
  const regla=esVoz?r.w:r.g
  return L.flatMap(({id,g,filas:f})=>{
   const a=esVoz?f.map(p=>p.voz):g
   return a.flatMap((t,j)=>{
    if(j+regla.length>a.length||r.fin&&j+regla.length!==a.length||
     !regla.every((p,i)=>p===null||tiene(a[j+i],p)))return []
    const k=r.nombre==='B'?regla.length:(r.nombre==='Er'&&esVoz?0:r.hueco)
    return [{id,desde:esVoz?f[j].W:j+1,hasta:esVoz?f[j+regla.length-1].W:j+regla.length,
      candidato:esVoz?f[j+k]?.W:j+k+1,recuperado:a[j+k],tramo:a.slice(j,j+regla.length)}]
   })
  })
 }
 const localizaciones=pistas.map(r=>{
  const grafica=todos(r,false),oral=todos(r,true)
  return {nombre:r.nombre,grafica,oral,comunes:grafica.filter(t=>oral.some(v=>v.id===t.id)).map(t=>t.id)}
 })
 const B=L.find(t=>t.id==='Bv4')
 const abren=B.g.flatMap((v,i)=>v.includes(60)?[i+1]:[])
 const cierran=B.g.flatMap((v,i)=>v.includes(1)&&i+1>abren.at(-1)?[i+1]:[])
 const vae=B.filas.filter(t=>t.voz.includes(209)).map(p=>p.W)
 const henua=B.filas.filter(t=>t.W>vae.at(-1)&&t.voz.includes(6)).map(p=>p.W)
 const N=cierran[0]-abren.at(-1)-1,Lw=henua[0]-vae.at(-1)-1
 function distribuir(n,m){
  if(!n)return m===0?[[]]:[]
  return Array.from({length:m+1},(_,i)=>distribuir(n-1,m-i).map(a=>[i,...a])).flat()
 }
 const reparto=[0,1].map(ceros=>{
  const casos=distribuir(N,Lw).filter(a=>a.filter(v=>!v).length===ceros)
  return {ceros,casos,primeraConVoz:casos.filter(a=>a[0]>0).length}
 })
 return {localizaciones,B:{abren,cierran,vae,henua,N,Lw,reparto}}
}
salida('anclasPuo',{hash,pistas,datos:O.map(medir)})

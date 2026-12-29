'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// Solo segmentos que incluyen ika. Un segmento con dos menciones cuenta una vez.
// La distancia es la del candidato mas cercano dentro de la misma linea.
const K=[700,710,711]
function medir(o){
 const casos=[]
 for(const {id,g,filas:f} of capa(o)){
  for(const [i,t] of f.entries()){
   if(!t.voz.includes(169))continue
   const candidatos=K.map(n=>g.flatMap((a,j)=>a.includes(n)?
    [{G:j+1,a,d:Math.abs(Math.floor((j+.5)*f.length/g.length)-i)}]:[])
    .sort((x,y)=>x.d-y.d||x.G-y.G)[0]||null)
   casos.push({id,W:t.W,voz:t.voz,candidatos})
  }
 }
 const res=[]
 for(const r of [0,1,2,3])for(const p of [169,247,434,226]){
  const a=casos.filter(t=>t.voz.includes(p))
  const cuentas={}
  const obj={}
  for(const t of a){
   const k=t.candidatos.flatMap((v,i)=>v&&v.d<=r?[K[i]]:[]).join('+')||'ninguno'
   cuentas[k]=(cuentas[k]||0)+1
   if(!obj[k])obj[k]=[]
   obj[k].push([t.id,t.W])
  }
  res.push({r,p,n:a.length,cuentas,...(p!==169&&r===3?{obj}:{})})
 }
 return {res,casos:casos.filter(t=>[247,434,226].some(p=>t.voz.includes(p)))}
}
salida('revaIka',{hash,K,datos:O.map(medir)})

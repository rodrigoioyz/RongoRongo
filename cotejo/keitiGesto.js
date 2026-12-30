'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B534. Emparejar 001 simple y henua por rango, sin usar el verbo ni la mano.
const bases=[200,240,250,300,320,340,380,600,730]
function medir(o){
 const L=capa(o),casos=[],controles=[],extremos=[],conRima=[]
 for(const {id,g,filas:f} of L){
  const a=g.flatMap((t,i)=>t.length===1&&t[0]===1?[i]:[])
  const b=f.flatMap((t,i)=>t.voz.includes(6)?[i]:[])
  const viables=a.length>=2&&a.length===b.length
  for(const [i,r] of f.entries()){
   const s='.'+r.voz.join('.')+'.'
   if(s.includes('.28.70.27.'))conRima.push({id,W:r.W,sigue:f[i+1]?.voz})
   if((s.includes('.28.70.27.')||s.includes('.28.27.'))&&f[i+1]?.voz.includes(6))extremos.push({id,W:r.W,voz:r.voz})
  }
  const objetivo=g.flatMap((t,i)=>t.some(n=>[204,206].includes(n))&&g[i+1]?.includes(1)?[i+1]:[])
  if(!viables&&!objetivo.length)continue
  const orden=viables?a.map((i,j)=>({G:i+1,W:f[b[j]].W,antes:g[i-1],voz:f[b[j]-1],despues:g[i+1],sigue:f[b[j]+1]})):[]
  if(viables)controles.push({id,n:a.length,orden:orden.filter(t=>t.antes?.some(x=>bases.includes(x-x%10)&&[4,6].includes(x%10)))})
  if(objetivo.length)casos.push({id,objetivo,orden,
    henua:b.map(j=>f[j].W),G:a.map(i=>i+1),
    entre:g.flatMap((s,i)=>s.includes(22)&&g[i+2]?.includes(1)?[i+1]:[]),
    entreVoz:f.flatMap((s,i)=>s.voz.includes(176)&&f[i+2]?.voz.includes(6)?[s.W]:[]),
    mismos:g.flatMap((s,i)=>s.some(x=>[204,206].includes(x))?[[i+1,s]]:[])})
 }
 return {casos,controles,extremos,conRima}
}
salida('keitiGesto',{hash,datos:O.map(medir)})

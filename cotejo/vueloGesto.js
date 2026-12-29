'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B537. Restringir dos intervalos en Bv9 sin utilizar las manos ni acciones.
// Registrar todos los desajustes de un grupo sin voz y un W sin grupo.
function medir(o){
 const L=capa(o),G=[],W=[],controles=[],pruebas=[]
 for(const {id,g,filas:f} of L){
  for(let i=0;i+6<g.length;i++)if(g[i].some(x=>[700,710,711].includes(x))&&g[i+5].includes(63)&&g[i+6].includes(1))G.push({id,G:i+1,v:g.slice(i,i+7)})
  for(let j=0;j+6<f.length;j++)if(f[j].voz.includes(169)&&f[j+5].voz.includes(87)&&f[j+6].voz.includes(6))
   W.push({id,W:f[j].W,v:f.slice(j,j+7)})
  if(['Br8','Bv2','Aa8','Cb7','Er5','Br4','Br7'].includes(id))continue
  for(const b of [200,240,250,300,320,340,380,600,730]){
   const p=g.flatMap((q,i)=>q.filter(x=>x===b+4||x===b+6).map(x=>{
    const j=Math.floor((i+.5)*f.length/g.length)
    return {x,G:i+1,W:f[j].W,rere:f.filter((s,k)=>Math.abs(k-j)<=2&&s.voz.includes(39)).map(s=>s.W)}
   }))
   if(new Set(p.map(t=>t.x)).size===2)controles.push({id,b,p})
  }
 }
 const bv=L.find(t=>t.id==='Bv9')
 for(const [n,base,desde] of [[4,G.find(t=>t.id==='Bv9').G,37],[3,bv.g.findIndex(s=>s.includes(41))+1,57]]){
  const g=bv.g.slice(base,base+n),v=bv.filas.filter(t=>t.W>desde&&t.W<=desde+n)
  const pares=[]
  for(let i=-1;i<n;i++)for(let j=-1;j<n;j++){
   if((i<0)!==(j<0))continue
   const x=g.filter((_,k)=>k!==i),y=v.filter((_,k)=>k!==j)
   const posiciones=x.flatMap((s,k)=>s.some(t=>t===304||t===306)?[y[k].W]:[])
   const aciertos=x.filter((s,k)=>(s.includes(304)&&y[k].voz.includes(39))||(s.includes(306)&&y[k].voz.includes(70))).length
   pares.push({omiteG:i<0?null:base+1+i,omiteW:j<0?null:desde+1+j,posiciones,aciertos})
  }
  pruebas.push({base,desde,g,v,pares})
 }
 return {G,W,controles,pruebas}
}
salida('vueloGesto',{hash,datos:O.map(medir)})

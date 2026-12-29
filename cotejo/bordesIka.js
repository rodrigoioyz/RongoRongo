'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

// B494. No hay interpolacion. Se cuentan tramos contiguos desde ambos extremos
// en el orden de la capa oral. Nunca se imputa 711 en un grupo desconocido.
const peces=[700,710,711]
function tramo(a,p){
 const i=a.findIndex(t=>!p(t))
 return i<0?a.length:i
}
function contar(o){
 const lineas=capa(o),extremos=[]
 for(const {id,g,filas} of lineas)for(const lado of ['inicio','final']){
  const final=lado==='final'
  const grupos=g.map((a,j)=>({G:j+1,a})),voz=filas.slice()
  if(final){grupos.reverse();voz.reverse()}
  const ng=tramo(grupos,t=>t.a.some(k=>peces.includes(k)))
  const nw=tramo(voz,t=>t.voz.includes(169))
  if(!ng&&!nw)continue
  const n=Math.max(ng,nw)+1
  extremos.push({id,lado,ng,nw,desdeBorde:grupos.slice(0,n),oral:voz.slice(0,n)})
 }
 // Control descriptivo. Buscar el ultimo estribillo en todas las lineas
 // de Keiti recto y contar cuantas posiciones lo siguen en cada canal.
 const cola=[]
 for(const {id,g,filas:f} of lineas.filter(x=>x.id.startsWith('Er'))){
  const a=g.findLastIndex((v,i)=>v.join('.')==='22.380'&&
    ['4.430','4.431'].includes(g[i-1]?.join('.')))
  const b=f.findLastIndex((t,i)=>t.voz.includes(635)&&f[i-1]?.voz.includes(176))
  if(a<0&&b<0)continue
  cola.push({id,G:a<0?null:a+1,W:b<0?null:f[b].W,
   ng:a<0?null:g.length-a-1,nw:b<0?null:f.length-b-1,
   grupos:a<0?null:g.slice(a+1),voz:b<0?null:f.slice(b+1)})
 }
 return {n:lineas.length*2,extremos,cola}
}
salida('bordesIka',{hash,peces,datos:O.map(contar)})

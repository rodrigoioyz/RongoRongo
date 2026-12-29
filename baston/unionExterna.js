// B117. node baston/unionExterna.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const destinos=[530,460,90],clave=a=>a.map(n=>String(n).padStart(3,'0')).join('-')
function indexar(ed){
 const lista=[]
 for(const [id,g] of ed){
  if(id.startsWith('I'))continue
  const f=g.flatMap((v,i)=>v.map((s,j)=>({s,i,j,n:v.length})))
  for(let k=1;k+2<f.length;k++){
   const [l,a,b,r]=f.slice(k-1,k+3)
   if(![21,22].includes(a.s)||[l,a,b,r].some(u=>!Number.isInteger(u.s)||u.s<1||u.s===999))continue
   const seq=clave([l.s,a.s,b.s,r.s]),izq=l.i===a.i,der=b.i===a.i
   lista.push({id,pieza:id[0],k:a.i+1,c:a.j+1,seq,grupo:g[a.i],base:a.s,destino:b.s,objetivo:destinos.includes(b.s),
    simples:a.n===1&&b.n===1,estado:izq&&der?'ambos':der?'derecha':izq?'izquierda':'aislado'})
  }
 }
 return lista
}
const [A,B]=M.map(indexar)
function evaluar(t){
 const igual=u=>t.seq===u.seq&&t.pieza===u.pieza
 const d1=A.filter(igual),d2=B.filter(igual)
 const estado=!d2.length?'sinPar':d2.length>1||d1.length>1?'ambiguo':d2[0].estado
 return {t,n1:d1.length,d2,estado}
}
const casos=A.filter(t=>t.simples&&(t.base===21||t.objetivo)).map(evaluar)
const contar=a=>({n:a.length,secuencias:new Set(a.map(x=>x.t.seq)).size,
 piezas:[...new Set(a.map(x=>x.t.pieza))].sort(),estados:a.reduce((o,{estado:e})=>{o[e]=(o[e]||0)+1;return o},{})})
const resumen=(base,clase)=>contar(casos.filter(x=>x.t.base===base&&x.t.objetivo===clase))
const datos={hashM,grupo21:resumen(21,true),control21:resumen(21,false),grupo22:resumen(22,true),casos}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./unionExterna.json'));console.log('OK unionExterna')
}else console.log(JSON.stringify(datos))

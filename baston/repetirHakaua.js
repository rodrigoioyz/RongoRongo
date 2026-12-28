// B186. node baston/repetirHakaua.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])


const puntos=[['Aa2',36,34,34],['Aa2',38,36,36],['Ab5',82,64,63],['Cb4',4,3,3],['Bv3',32,29,27]]
const eq=(u,v)=>u!==undefined&&v!==undefined&&JSON.stringify(u)===JSON.stringify(v)
const ent=(A,k)=>{
 const c=A[k-1],a=A[k-2],b=A[k]
 return {a,c,b,flancos:eq(a,b),inmediato:eq(a,c)||eq(b,c),aDos:eq(A[k-3],c)||eq(A[k+1],c)}
}
function medir(ed,e){
 const casos=puntos.map(([id,w,...pos])=>{
  const [,W,G]=ed.find(t=>t[0]===id),g=pos[e]
  assert(W[w-1].includes(280))
  assert.deepEqual(G[g-1],id==='Bv3'?[95]:[90])
  const iz=W[w-2],de=W[w]
  return {id,w,g,oral:ent(W,w),graf:ent(G,g),palabras:ent(W.flat(),W.slice(0,w-1).flat().length+W[w-1].indexOf(280)+1),
    comun:Array.from(new Set(iz.filter(v=>de.includes(v))))}
 })
 const posiciones=[],tras={},lineas=new Set()
 for(const [id,W] of ed)for(const [i,t] of W.entries()){
  if(t.includes(280))continue
  for(let j=0;j<t.length;j++)if(t[j]===95){
   const sig=t[j+1]??null
   posiciones.push({id,w:i+1,p:j+1,n:t.length,sig,etiqueta:dic[sig]||null})
   lineas.add(id)
   if(!j&&sig!==null)tras[sig]=(tras[sig]||0)+1
  }
 }
 const cuenta={menciones:posiciones.length,segmentos:new Set(posiciones.map(x=>x.id+'#'+x.w)).size,
  lineas:lineas.size,inicio:posiciones.filter(t=>t.p===1).length,
  inicialConOtro:Object.values(tras).reduce((s,n)=>s+n,0),seguidores:Object.keys(tras).length,
  final:posiciones.filter(t=>t.p===t.n).length,solo:posiciones.filter(t=>t.n===1).length,tras}
 return {casos,posiciones,cuenta}
}
const matrices=O.map(medir)
assert.deepEqual(matrices[0].posiciones,matrices[1].posiciones)
salida('repetirHakaua',{hashM,matrices})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B457. Control de la ranura despues de ka en la voz. Cero es ka en esta capa.
const formas=[390,411],pron=[49,236]
function estudiar(o){
 const marcos=[],piri=[],pares=[]
 for(const {id,filas} of capa(o)){
  for(const {W,voz:v} of filas){
   for(let i=0;i<v.length;i++){
    const x=v[i],lugar={id,W,puesto:i+1,x,v}
    if(formas.includes(x))piri.push({...lugar,ka:v[i-1]===0,pron:pron.includes(v[i+1])?v[i+1]:null})
    if(i&&v[i-1]===0&&pron.includes(v[i+1]))marcos.push({...lugar,pron:v[i+1]})
   }
  }
  for(let k=1;k<filas.length;k++){
   const a=filas[k-1],b=filas[k]
   if(a.voz.length!==b.voz.length||a.W+1!==b.W)continue
   const d=a.voz.flatMap((c,i)=>b.voz[i]===c?[]:[i])
   if(d.length===1&&[a.voz[d[0]],b.voz[d[0]]].sort((x,y)=>x-y).join('.')==='49.236')
    pares.push({id,a,b})
  }
 }
 const n=pron.map(p=>marcos.filter(t=>t.pron===p).length)
 const comunes=[...new Set(marcos.map(t=>t.x))].filter(x=>pron.every(p=>marcos.some(t=>t.x===x&&t.pron===p)))
 assert.deepEqual(n,[13,3])
 assert.deepEqual(comunes,[110])
 assert.deepEqual(piri.filter(t=>t.x===390).map(t=>t.ka),[true,true,true])
 return {n,comunes,pares,marcos,piri}
}
salida('predicadoDoble',{hash,datos:O.map(estudiar)})

// B48. node baston/extremoCb1.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}

// Los códigos orales se evalúan por segmento. El orden de M es gráfico y el de O, oral.
const bases=[24,28,70,154,156,167]
function pares(ed,x,y,modo){
 const out=[]
 for(const [l,a] of ed){
   const t=modo==='componentes'?a.flat().map(v=>[v]):a
   for(let i=0;i+1<t.length;i++)for(const [p,q] of [[x,y],[y,x]])
     if(t[i].includes(p)&&t[i+1].includes(q))
       out.push({l,inicio:i+1,orden:[p,q],detalle:t.slice(i,i+2)})
 }
 return out
}
// A y V son pertenencia a dos clases, el punto excluye ambas.
const mascaras=['A.AVV','AV.V.V.V.V.']
function buscar(ed,x,y,modo){
 const out=[]
 for(const [l,a] of ed){
   const t=modo==='componentes'?a.flat().map(v=>[v]):a
   const s=t.map(g=>g.includes(x)?(g.includes(y)?'!':'A'):g.includes(y)?'V':'.').join('')
   for(const patron of mascaras)
     for(let i=s.indexOf(patron);i!==-1;i=s.indexOf(patron,i+1))
       out.push({l,patron,inicio:i+1,detalle:t.slice(i,i+patron.length)})
 }
 return out
}
function medir(ed,e){
 const g=M[e], orales=pares(ed,227,111,'voz')
 const resultados=bases.map(b=>({b,grupos:pares(g,53,b,'grupos'),
   componentes:pares(g,53,b,'componentes'),
   serieGrupos:buscar(g,53,b,'grupos'),serieComponentes:buscar(g,53,b,'componentes')}))
 const voz=buscar(ed,227,111,'voz')
 const lineas=orales.map(({l,inicio,orden})=>{
   const [,W,G]=ed.find(t=>t[0]===l)
   const ix=G.flatMap((grupo,i)=>grupo.some(n=>[53,...bases].includes(n))?[[i+1,txt(grupo)]]:[])
   return {l,inicio,orden,segmentos:W.length,grupos:G.length,signos:ix}
 })
 const [,W,G]=ed.find(t=>t[0]==='Cb1')
 assert.deepEqual(G.slice(-3),[[6],[0],[0]])
 const cb1={cola:G.slice(-7).map(txt),voz:W.slice(-3)}
 return {orales,lineas,resultados,voz,cb1}
}
const [D1,D2]=O.map(medir)
emitir('extremoCb1.json',{sha256,D1,D2})

// B137. node baston/transferirAa2.js [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const {codigo}=require('./marcosVoz.js')
const lex={'001':[6],'007':[194],'070':[111],'430':[40,44],'048':[273,330]}
const kt=w=>w?.length===2&&w[0]===16&&w[1]===1
function medir(ed){
 const signos=[],frases=[],reis=[]
 const otras=ed.filter(t=>t[0]!=='Aa2')
 assert.equal(otras.length,82)
 for(const [id,W,G] of otras){
  const n=W.length,m=G.length,C=G.map(codigo)
  const centro=k=>Math.floor((k+.5)*n/m)
  const ks=G.flatMap((g,k)=>g.includes(76)?[k]:[])
  const ws=W.flatMap((w,i)=>kt(w)?[i]:[])
  for(const i of ws)frases.push({id,i:i+1,rei:!!W[i+1]?.includes(194),coinciden:ks.map(k=>k+1)})
  for(const [k,c] of C.entries()){
   if(c!=='007')continue
   const op=W.flatMap((w,i)=>i>0&&Math.abs(i-centro(k))<=3&&w.includes(194)?[{i:i+1,antes:W[i-1],kt:kt(W[i-1])}]:[])
   if(op.length)reis.push({id,k:k+1,antes:C[k-1]??null,prev076:!!G[k-1]?.includes(76),op})
  }
  for(const k of ks){
   const tipo=G[k].length===1?'solo':G[k].at(-1)===76?'terminal':'interno'
   const a=[]
   for(let h=Math.max(0,k-5);h<=Math.min(k+5,m-1);h++){
    if(h===k||!lex[C[h]])continue
    for(let j=Math.max(0,centro(h)-3);j<=Math.min(n-1,centro(h)+3);j++){
     if(!lex[C[h]].some(u=>W[j].includes(u)))continue
     const i=j+k-h
     if(i>=0&&i<n)a.push({h:h+1,c:C[h],j:j+1,i:i+1,d:h-k})
    }
   }
   const candidatos=[...new Set(a.map(x=>x.i))].map(i=>{
    const b=a.filter(t=>t.i===i)
    return {i,w:W[i-1],kt:kt(W[i-1]),kua:W[i-1][0]===16,vecino:b.some(t=>Math.abs(t.d)===1),
     doble:b.some(l=>l.d<0&&b.some(r=>r.d>0&&r.c!==l.c)),b}
   })
   const dobles=candidatos.filter(t=>t.doble)
   signos.push({id,k:k+1,g:C[k],tipo,despues007:C[k+1]==='007',frases:ws.map(i=>i+1),candidatos,estricto:dobles.length===1?dobles[0].i:null})
  }
 }
 const resumen={}
 for(const tipo of ['solo','terminal','interno']){
  const s=signos.filter(t=>t.tipo===tipo),v=s.filter(t=>t.candidatos.some(u=>u.vecino))
  const f=s.flatMap(t=>t.candidatos.filter(u=>u.i===t.estricto))
  resumen[tipo]={n:s.length,lineas:new Set(s.map(t=>t.id)).size,conFrase:s.filter(t=>t.frases.length).length,
   despues007:s.filter(t=>t.despues007).length,estrictos:f.length,kua:f.filter(t=>t.kua).length,kt:f.filter(t=>t.kt).length,
   vecino:v.length,kuaVecino:v.filter(t=>t.candidatos.some(u=>u.vecino&&u.kua)).length,ktVecino:v.filter(t=>t.candidatos.some(u=>u.vecino&&u.kt)).length}
 }
 const libre=reis.filter(t=>!t.prev076&&t.antes)
 return {resumen,nFrases:frases.length,nLineas:new Set(frases.map(t=>t.id)).size,conRei:frases.filter(t=>t.rei).length,con076:frases.filter(t=>t.coinciden.length).length,
  reiSin076:libre.length,unicas:libre.filter(t=>t.op.length===1).length,ktSin076:libre.filter(t=>t.op.some(u=>u.kt)).length,signos,frases,reis}
}
const out={hashM,D1:medir(O[0]),D2:medir(O[1])}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./transferirAa2.json'));console.log('OK transferirAa2')
}else console.log(JSON.stringify(out))

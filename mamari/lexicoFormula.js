'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const labels={...JSON.parse(oral.match(/const dic=(\{[^\n]+\})/)[1]),42:'kai',55:'haú',72:'hia',93:'toga',239:'hagai'}
const gloss=w=>labels[w]??('W'+w)
const signs=[4,522,700,600,59,400]
const proposals={4:[95],522:[48],700:[169,42],600:[40],400:[40],59:[55,72]}
function train(lines,r,scope){
 const corpus=lines.filter(([id])=>scope==='AC'?'AC'.includes(id[0]):!['Bv12','Ev6'].includes(id))
 assert.ok(!corpus.some(([id])=>id==='Bv12'||id==='Ev6'))
 const vocabulary=[...new Set(corpus.flatMap(l=>l[1].flat()))]
 const models={}
 for(const sign of signs){
  const d=new Map(vocabulary.map(word=>[word,{word,label:gloss(word),hits:0,expected:0}]))
  let n=0,rows=0
  for(const [id,w,g] of corpus){
   const positions=g.flatMap((row,j)=>row.map(Math.abs).includes(sign)?[Math.floor((j+.5)*w.length/g.length)]:[])
   if(!positions.length)continue
   n+=positions.length;rows++
   const cache=new Map()
   for(const p of positions){
    const lo=Math.max(0,p-r),hi=Math.min(w.length-1,p+r),width=hi-lo+1
    for(const word of new Set(w.slice(lo,hi+1).flat()))d.get(word).hits++
    if(!cache.has(width)){
     const counts=new Map()
     for(let j=0;j<w.length;j++){
      const words=new Set(Array.from({length:width},(_,i)=>w[(i+j)%w.length]).flat())
      for(const word of words)counts.set(word,(counts.get(word)??0)+1)
     }
     cache.set(width,counts)
    }
    for(const [word,k]of cache.get(width))d.get(word).expected+=k/w.length
   }
  }
  const ranked=[...d.values()]
  for(const rec of ranked)rec.score=Number((rec.hits-rec.expected).toFixed(10))
  ranked.sort((a,b)=>b.score-a.score||a.word-b.word)
  ranked.forEach((s,i)=>s.rank=i+1)
  models[sign]={sign,n,rows,top:ranked.slice(0,5),wanted:proposals[sign].map(w=>d.get(w)??{word:w,absent:true}),d}
 }
 return {r,scope,lines:corpus.length,vocab:vocabulary.length,models}
}
function report(){
 return editions.map(lines=>[['rest',1],['rest',0],['AC',1],['AC',0]].map(([scope,r])=>{
  const fit=train(lines,r,scope)
  for(const x of Object.values(fit.models))delete x.d
  return fit
 }))
}
assert.equal(labels[40],'manu')
assert.equal(labels[48],'ariki')
assert.equal(labels[169],'ika')
if(require.main===module)console.log(JSON.stringify(report(),null,2))
module.exports={train,editions,gloss}

'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const {editions,gloss}=require('./lexicoFormula.js')
// Generalización de R105 a cualquier signo y a grupos filtrados.
function weights(lines,accept=()=>true){
 const matrix=new Map()
 for(const [id,w,g]of lines){
  const cache=new Map()
  for(const [j,row]of g.entries()){
   const pos=Math.floor((j+.5)*w.length/g.length),lo=Math.max(0,pos-1),hi=Math.min(w.length-1,pos+1)
   const width=hi-lo+1
   if(!cache.has(width)){
    const expected=new Map()
    for(let i=0;i<w.length;i++){
     const terms=new Set(Array.from({length:width},(_,k)=>w[(i+k)%w.length]).flat())
     for(const term of terms)expected.set(term,(expected.get(term)??0)+1)
    }
    cache.set(width,expected)
   }
   const observed=new Set(w.slice(lo,hi+1).flat())
   for(const code of new Set(row.map(Math.abs).filter(readable))){
    if(!accept(row,code))continue
    if(!matrix.has(code))matrix.set(code,{count:0,map:new Map()})
    const o=matrix.get(code)
    o.count++
    for(const [term,c] of cache.get(width))o.map.set(term,(o.map.get(term)??0)+Number(observed.has(term))-c/w.length)
   }
  }
 }
 return matrix
}
function compare(data,lines){
 const ac=lines.filter(([id])=>'AC'.includes(id[0]))
 const model=weights(ac)
 const fit=require('./lexicoFormula.js').train(lines,1,'AC')
 for(const [s,o]of Object.entries(fit.models))for(const item of o.d.values())
  assert.ok(Math.abs(item.score-(model.get(+s)?.map.get(item.word)??0))<1e-8)
 const tasks=[['Bv12',18,1],['Ev6',35,-1]].map(([id,p,step])=>{
  const terms=lines.find(t=>t[0]===id)[1]
  return {id,words:Array.from({length:5},(_,i)=>terms[p-1+i*step])}
 })
 return [...'GKHR'].map(tablet=>{
  const pool=new Map()
  for(const [id,g] of data)if(id[0]===tablet){
   const v=flatten(g).map(o=>o.v)
   for(let j=0;j+5<=v.length;j++){
    const seq=v.slice(j,j+5)
    if(!seq.every(readable))continue
    const key=seq.join('.')
    if(!pool.has(key))pool.set(key,[])
    pool.get(key).push([id,j+1])
   }
  }
  const expected=tablet==='K'?'4.522.700.400.59':'4.522.700.600.59'
  assert.ok(pool.has(expected))
  const tests=tasks.map(({id,words})=>{
   const candidates=[...pool].map(([key,at])=>{
    const parts=key.split('.').map((s,k)=>Math.max(0,...words[k].map(word=>model.get(+s)?.map.get(word)??0)))
    return {key,at,score:Number(parts.reduce((a,b)=>a+b,0).toFixed(9))}
   }).sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key,'en'))
   const target=candidates.find(c=>c.key===expected)
   return {id,target,rank:1+candidates.filter(o=>o.score>target.score).length,ties:candidates.filter(o=>o.score===target.score).length,
    strongestOther:candidates.find(o=>o.key!==expected)}
  })
  return {tablet,n:pool.size,tests}
 })
}
function sensitivity(lines){
 const rows=[]
 for(const omit of ['-','A','B','C','E']){
  const selection=lines.filter(([id])=>id[0]!==omit&&!['Bv12','Ev6'].includes(id))
  for(const kind of ['simple','compound']){
   const record=weights(selection,(a,c)=>c===4&&(a.length===1)===(kind==='simple')).get(4)
   const terms=[...record.map].map(([word,x])=>({word,label:gloss(word),score:Number(x.toFixed(9))})).sort((a,b)=>b.score-a.score||a.word-b.word)
   rows.push({omit,kind,n:record.count,top:terms.slice(0,3),iheRank:terms.findIndex(o=>o.word===95)+1})
  }
 }
 return rows
}
module.exports={D1,D2,editions,weights,readable,flatten}
if(require.main===module)console.log(JSON.stringify([D1,D2].map((d,i)=>({comparison:compare(d,editions[i]),simple:sensitivity(editions[i])})),null,2))

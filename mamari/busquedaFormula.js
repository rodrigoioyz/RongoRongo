'use strict'
const {train,editions,gloss}=require('./lexicoFormula.js')
const assert=require('node:assert/strict')
const refs=['Bv12:18:1','Ev6:35:-1']
function tournament(lines,bird){
 const fit=train(lines,1,'AC'),signs=[4,522,700,bird,59]
 const pool=lines.filter(([id])=>'BE'.includes(id[0]))
 assert.equal(pool.length,39)
 const windows=[]
 for(const [id,w]of pool){
  for(const step of [1,-1])for(let j=0;j<w.length;j++){
   if(!w[j+4*step])continue
   const terms=signs.map((s,i)=>{
    const ranked=w[j+i*step].map(v=>fit.models[s].d.get(v)).filter(o=>o&&o.score>0).sort((a,b)=>b.score-a.score||a.word-b.word)
    return {weight:ranked[0]?.score??0,label:ranked[0]?.label??null}
   })
   windows.push({key:[id,j+1,step].join(':'),terms})
  }
 }
 const variants=['11111','01111','10111','11011','11101','11110','01110','10001']
 const tests=variants.map(mask=>{
  const ranked=windows.map(({key,terms})=>({key,score:Number(terms.reduce((s,t,i)=>s+Number(mask[i])*t.weight,0).toFixed(9)),
    labels:terms.map((t,i)=>mask[i]==='1'?t.label:null)})).sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key,'en'))
  const targets=refs.map(key=>{
   const t=ranked.find(x=>x.key===key)
   return {...t,rank:1+ranked.filter(o=>o.score>t.score).length,ties:ranked.filter(o=>o.score===t.score).length}
  })
  const alternatives=ranked.filter(o=>!refs.includes(o.key))
  return {mask,targets,alternatives:alternatives.slice(0,3)}
 })
 return {bird,n:windows.length,tests}
}
console.log(JSON.stringify(editions.map(lines=>[600,400].map(b=>tournament(lines,b))),null,2))

'use strict'
const {training}=require('./avesVuelo.js')
const {weights}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
function run(lines){
 const model=weights(lines.filter(([id])=>id!=='Aa8'))
 const [,w,g]=lines.find(t=>t[0]==='Aa8')
 const graphics=g.flatMap((t,i)=>t.join('.')==='25.9.5'?[i]:[])
 const speech=w.flatMap((t,i)=>t.includes(4)&&w[i-1]?.includes(6)?[i]:[])
 assert.equal(graphics.length,8)
 assert.equal(speech.length,8)
 const G=graphics[4]+1,W=speech[4]+1
 const glyphs=g.slice(G,graphics[5]),terms=w.slice(W,speech[5]-1)
 assert.equal(glyphs.length,4)
 assert.equal(terms.length,5)
 const tests=[]
 for(const version of [734,737])for(const hide of [[],[194],[44],[6],[194,44,6]]){
  const blocked=[39,87,...hide]
  const results=[]
  for(const kind of ['double','skip'])for(let at=0;at<(kind==='double'?4:5);at++){
   let u=0
   const details=glyphs.map((row,i)=>{
    if(kind==='skip'&&u===at)u++
    const n=(kind==='double'&&i===at)?2:1
    const allowed=terms.slice(u,u+n).flat().filter(k=>!blocked.includes(k))
    const slots=Array.from({length:n},(_,j)=>W+u+j+1)
    u+=n
    const choices=row.map(x=>{
     const code=x===734?version:x,dict=model.get(code)?.map
     const best=allowed.map(word=>({word,value:dict?.get(word)??0})).filter(v=>v.value>0).sort((a,b)=>b.value-a.value||a.word-b.word)[0]
     return {code,word:best?.word??null,score:+(best?.value??0).toFixed(8)}
    })
    return {slots,choices}
   })
   const total=+details.flatMap(t=>t.choices).reduce((s,t)=>s+t.score,0).toFixed(7)
   results.push({kind,at:at+1,total,details})
  }
  const best=Math.max(...results.map(t=>t.total))
  tests.push({version,blocked,best,ties:results.filter(t=>t.total===best).map(t=>[t.kind,t.at]),results})
 }
 return {G:G+1,W:W+1,glyphs,terms,tests}
}
console.log(JSON.stringify(training.map(run)))

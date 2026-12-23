'use strict'
const {training}=require('./avesVuelo.js')
const {weights}=require('./retornoFormula.js')
const previous=require('./interiorAa8.json')
const assert=require('node:assert/strict')
function best(m,signs,words,one){
 if(!signs.length||!words.length)return 0
 const [s,...rest]=signs
 let v=best(m,rest,words,one)
 for(const [j,t]of words.entries()){
  const score=m.get(s)?.map.get(t)??0
  if(score>0)v=Math.max(v,score+(one?0:best(m,rest,words.filter((_,k)=>j!==k),false)))
 }
 return v
}
function run(d,i){
 const model=weights(d.filter(t=>t[0]!=='Aa8'))
 const {G,W,glyphs,terms,tests}=previous[i]
 const out=[]
 for(const version of [734,737])for(const one of [false,true])for(const filter of [false,true]){
  const blocked=new Set([39,87,...(filter?[0,1,2,3,5,7,13,16,33,36]:[])])
  const options=tests.find(t=>t.version===version&&t.blocked.length===2).results
  assert.equal(options.length,9)
  const scores=options.map(t=>{
   const parts=t.details.map(({slots},j)=>{
    const codes=glyphs[j].map(n=>n===734?version:n)
    const words=slots.flatMap(s=>terms[s-W]).filter(n=>!blocked.has(n))
    return {G:G+j,slots,score:+best(model,codes,words,one).toFixed(7)}
   })
   return {kind:t.kind,at:t.at,total:+parts.reduce((z,p)=>z+p.score,0).toFixed(6),parts}
  })
  const high=Math.max(...scores.map(s=>s.total))
  const winners=scores.filter(s=>s.total===high)
  const positions=terms.map((_,k)=>[k+W,[...new Set(winners.map(t=>t.parts.find(p=>p.slots.includes(k+W))?.G??null))]])
  out.push({version,one,filter,high,positions,ties:winners.map(s=>s.kind+s.at),scores})
 }
 return out
}
console.log(JSON.stringify(training.map(run)))

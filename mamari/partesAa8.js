'use strict'
const {training}=require('./avesVuelo.js')
const {weights}=require('./retornoFormula.js')
const previous=require('./interiorAa8.json')
const assert=require('node:assert/strict')
const all=(n,m,i=0,j=0)=>{
 if(i===6&&j===5)return [[]]
 const paths=[]
 for(let a=1;a<=n&&i+a<=6;a++)for(let b=1;b<=m&&j+b<=5;b++){
  for(const rest of all(n,m,i+a,j+b))paths.push([[i,a,j,b],...rest])
 }
 return paths
}
const distinct=a=>[...new Set(a)]
function run(lines,d){
 const model=weights(lines.filter(t=>t[0]!=='Aa8'))
 const {glyphs,W,terms}=previous[d]
 const result=[]
 for(const version of [734,737])for(const filter of [false,true]){
  const codes=glyphs.flat().map(c=>c===734?version:c)
  const blocked=[39,87,...filter?[0,1,2,3,5,7,13,16,33,36]:[]]
  const cache=new Map()
  function block([i,a,j,b]){
   const key=[i,a,j,b].join(',')
   if(cache.has(key))return cache.get(key)
   const words=terms.slice(j,j+b).flat().filter(t=>!blocked.includes(t))
   const codesHere=codes.slice(i,i+a)
   function assign(k,remaining){
    if(k===a)return [{score:0,links:[]}]
    const choices=assign(k+1,remaining)
    for(const [z,w]of remaining.entries()){
     const v=model.get(codesHere[k])?.map.get(w)??0
     if(v<=0)continue
     for(const t of assign(k+1,remaining.filter((_,h)=>h!==z))){
      choices.push({score:t.score+v,links:[[codesHere[k],w],...t.links]})
     }
    }
    const max=Math.max(...choices.map(t=>t.score))
    return choices.filter(t=>Math.abs(t.score-max)<1e-8)
   }
   const opt=assign(0,words)
   const record={span:[W+j,W+j+b-1],codes:codesHere,score:opt[0].score,links:opt.map(t=>t.links)}
   cache.set(key,record)
   return record
  }
  for(const [size,width]of [[2,1],[3,2]]){
   const paths=all(size,width).map(path=>{
    const parts=path.map(block)
    return {path,total:+parts.reduce((v,p)=>v+p.score,0).toFixed(7),parts}
   })
   if(width===1)assert.equal(paths.length,5)
   const max=Math.max(...paths.map(t=>t.total))
   const win=paths.filter(t=>t.total===max)
   const span=distinct(win.map(t=>t.parts.find(p=>p.codes.includes(version)).span.join('-')))
   const support=[194,6].map(w=>({w,perWinner:win.map(t=>distinct(t.parts.flatMap(p=>p.links.flat().filter(x=>x[1]===w).map(x=>x[0]))))}))
   result.push({version,filter,width,n:paths.length,max,span,support,win})
  }
 }
 return result
}
console.log(JSON.stringify(training.map(run)))

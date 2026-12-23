'use strict'
const {D1,D2,editions,weights,readable,flatten}=require('./retornoFormula.js')
const targets=['4.522.700.600.59','4.522.700.400.59']
function pool(data,lines){
 const model=weights(lines.filter(([id])=>'AC'.includes(id[0])))
 const chains=new Map(),tablets=new Set()
 let total=0
 for(const [id,g]of data){
  if('ABCE'.includes(id[0]))continue
  const seq=flatten(g).map(o=>o.v)
  for(let j=0;j+5<=seq.length;j++){
   const part=seq.slice(j,j+5)
   if(!part.every(readable))continue
   const key=part.join('.')
   if(!chains.has(key))chains.set(key,[])
   chains.get(key).push([id,j+1])
   tablets.add(id[0])
   total++
  }
 }
 const results=[]
 for(const [id,start,step]of [['Bv12',18,1],['Ev6',35,-1]]){
  const w=lines.find(t=>t[0]===id)[1]
  const terms=Array.from({length:5},(_,i)=>w[start-1+i*step])
  const scores=[...chains].map(([key,at])=>({key,at,parts:key.split('.').map((s,i)=>Math.max(0,...terms[i].map(t=>model.get(+s)?.map.get(t)??0)))}))
  for(const positions of [[1,2,3,4,5],[2,3,4],[1,5]]){
   const ranked=scores.map(o=>({...o,score:+positions.reduce((a,k)=>a+o.parts[k-1],0).toFixed(9)})).sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key,'en'))
   function stats(o){
    return {...o,rank:1+ranked.filter(p=>p.score>o.score).length,ties:ranked.filter(p=>p.score===o.score).length}
   }
   results.push({id,positions,known:targets.map(key=>stats(ranked.find(o=>o.key===key))),other:stats(ranked.find(o=>!targets.includes(o.key)))})
  }
 }
 return {tablets:[...tablets].sort(),total,distinct:chains.size,results}
}
console.log(JSON.stringify([D1,D2].map((d,i)=>pool(d,editions[i])),null,2))

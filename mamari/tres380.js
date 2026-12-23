'use strict'
const {editions}=require('./retornoFormula')
const assert=require('node:assert/strict')
function run(d){
 const out=[]
 for(const [id,w,g] of d)for(const [i,a]of g.entries()){
  const group=a.map(Math.abs).join('.')
  if(!['380.50','380.11'].includes(group))continue
  const center=j=>Math.floor((j+.5)*w.length/g.length)+1
  const positions=term=>w.flatMap((t,j)=>t.includes(term)?[j+1]:[])
  const next=g[i+1].map(Math.abs)
  const cue=next[0]===2?47:next[0]===600?40:null
  assert(cue)
  const anchors=positions(cue).filter(k=>Math.abs(k-center(i+1))<=3)
  const at=K=>({K,henua:positions(6).filter(n=>Math.abs(n-K)<=1),kikiu:positions(241).filter(n=>Math.abs(n-K)<=1),kiore:positions(635).filter(n=>Math.abs(n-K)<=1)})
  out.push({id,group,G:i+1,next,proportional:at(center(i)),nearestHenua:Math.min(...positions(6).map(k=>Math.abs(k-center(i)))),
   cue,projectedNext:center(i+1),anchors:anchors.map(j=>({j,offset:j-center(i+1),before:[1,2].map(k=>({k,indices:w[j-k-1],henua:w[j-k-1]?.includes(6)}))}))})
 }
 return out
}
console.log(JSON.stringify(editions.map(run),null,2))

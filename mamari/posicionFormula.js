'use strict'
const {train,editions,gloss}=require('./lexicoFormula.js')
const assert=require('node:assert/strict')
function permutations(a){
 if(!a.length)return [[]]
 return a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))
}
const round=x=>Number(x.toFixed(9))
function locate(fit,w,sequence,ref,full){
 const options=permutations(sequence)
 assert.equal(options.length,120)
 const weights=Object.fromEntries(sequence.map(s=>[s,w.map(words=>Math.max(0,...words.map(word=>fit.models[s].d.get(word)?.score??0)))]))
 function score(seq,ix){return round(seq.reduce((sum,s,i)=>sum+weights[s][ix[i]-1],0))}
 const windows=[]
 for(let j=1;j<=w.length;j++)for(const step of [1,-1]){
  if(j+4*step>w.length||j+4*step<1)continue
  const ix=sequence.map((_,i)=>j+i*step)
  windows.push({ix,score:score(sequence,ix)})
 }
 const ranking=arr=>{
  const target=score(sequence,ref)
  const above=arr.filter(o=>o.score>target).length,equal=arr.filter(o=>o.score===target).length
  const best=Math.max(...arr.map(o=>o.score))
  return {n:arr.length,target,above,equal,best,winners:arr.filter(o=>o.score===best).map(o=>o.ix)}
 }
 const place=ranking(windows),order=ranking(options.map(ix=>({ix,score:score(ix,ref)})))
 const contributions=sequence.map((s,i)=>{
  const words=w[ref[i]-1],max=weights[s][ref[i]-1]
  return [s,max,words.filter(t=>max>0&&fit.models[s].d.get(t)?.score===max).map(gloss)]
 })
 return {bird:sequence[3],place,order,...(full?{contributions}:{})}
}
function run(lines,scope,r){
 const fit=train(lines,r,scope)
 const held=['Bv12','Ev6'].map(id=>{
  const w=lines.find(t=>t[0]===id)[1]
  const ref=id==='Bv12'?[18,19,20,21,22]:[35,34,33,32,31]
  return {id,ref,results:[600,400].map(bird=>locate(fit,w,[4,522,700,bird,59],ref,scope==='rest'&&r===1))}
 })
 return {scope,r,held}
}
console.log(JSON.stringify(editions.map(lines=>['rest','AC'].flatMap(s=>[1,0].map(r=>run(lines,s,r)))),null,2))

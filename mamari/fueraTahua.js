'use strict'
const {training}=require('./avesVuelo.js')
const {gloss}=require('./lexicoFormula.js')
const {readable}=require('./retornoFormula.js')
const assert=require('node:assert/strict')
function convolve(a,b){
 const sums=Array(a.length+b.length-1).fill(0n)
 a.forEach((x,i)=>b.forEach((y,j)=>sums[i+j]+=x*y))
 return sums
}
const total=a=>a.reduce((v,t)=>v+t,0n)
function scan(lines,r){
 const valid=lines.filter(([id])=>'BC'.includes(id[0]))
 const index=new Map()
 for(const [id,w,g]of valid){
  const vocabulary=[...new Set(w.flat())]
  const byCode=new Map()
  for(const [i,row]of g.entries()){
   const context=g.slice(Math.max(i-1,0),i+2).flat().map(Math.abs)
   if(context.some(v=>!readable(v)||[1,25,380].includes(v)))continue
   for(const code of new Set(row.map(Math.abs))){
    if(!byCode.has(code))byCode.set(code,[])
    byCode.get(code).push([i+1,Math.floor((i+.5)*w.length/g.length)])
   }
  }
  for(const [code,places]of byCode){
   if(!index.has(code))index.set(code,[])
   index.get(code).push({id,w,vocabulary,places})
  }
 }
 function evaluate(code,word,trace=false){
  const a=index.get(code)
  let n=0,hit=0,expectation=0,dist=[1n]
  const details=[]
  for(const {id,w,vocabulary,places}of a){
   n+=places.length
   if(!vocabulary.includes(word)){
    if(trace)details.push({id,n:places.length,matches:[],absent:true})
    continue
   }
   const flags=w.map(t=>t.includes(word))
   const matches=[],freq=Array(places.length+1).fill(0n)
   for(let shift=0;shift<w.length;shift++){
    let c=0,last=-1
    // Los límites de las ventanas crecen. Tomar la primera posición libre
    // compatible deja todas las posibilidades posteriores disponibles.
    for(const [G,k]of places){
     for(let j=Math.max(0,k-r,last+1);j<=Math.min(w.length-1,k+r);j++){
      if(!flags[(j+shift)%w.length])continue
      if(!shift)matches.push([G,j+1])
      last=j;c++;break
     }
    }
    if(shift===0)hit+=c
    expectation+=c/w.length
    freq[c]++
   }
   if(trace){
    details.push({id,n:places.length,matches,freq:freq.map(Number)})
    dist=convolve(dist,freq)
   }
  }
  const result={code,word,label:gloss(word),n,hit,expected:+expectation.toFixed(6),excess:+(hit-expectation).toFixed(6)}
  if(trace){
   const denominator=total(dist),tail=total(dist.slice(hit))
   Object.assign(result,{details,distribution:dist.map(String),tail:String(tail),denominator:String(denominator),fraction:Number(tail)/Number(denominator)})
  }
  return result
 }
 const target=evaluate(11,6,true)
 const signs=[...index.keys()].filter(k=>new Set(index.get(k).map(t=>t.id[0])).size>=2).map(k=>evaluate(k,6)).sort((a,b)=>b.excess-a.excess||a.code-b.code)
 const words=[...new Set(valid.flatMap(t=>t[1].flat()))].map(w=>evaluate(11,w)).sort((a,b)=>b.excess-a.excess||a.word-b.word)
 assert.ok(signs.some(t=>t.code===11))
 return {r,lines:valid.length,target,signs,wordCount:words.length,wordTop:words.slice(0,10),wordRank:1+words.filter(t=>t.excess>target.excess).length,signRank:1+signs.filter(t=>t.excess>target.excess).length}
}
console.log(JSON.stringify(training.map(d=>[scan(d,0),scan(d,1)]),null,2))

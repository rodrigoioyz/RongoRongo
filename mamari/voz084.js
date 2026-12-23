// R076. La unidad de apoyo es la tablilla. La unidad de rotación es la línea.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
const norm=x=>x===427?184:x
const words=[...new Set(lex.map(norm))]
assert.equal(words.length,47)
const seed=84056,N=9999
function analyze(lines,r){
 assert.equal(lines.length,83)
 let state=seed
 const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const probes=[]
 for(const [id,W,G] of lines){
   const tablet='ABCE'.indexOf(id[0])
   assert.ok(tablet>=0&&W.length>0)
   const speech=W.map(w=>[...new Set(w.map(norm).map(x=>words.indexOf(x)).filter(i=>i>=0))])
   const groups=[]
   for(const [j,g] of G.entries()){
     const tags=[56,84].filter(x=>g.includes(x))
     if(tags.length!==1)continue
     const pos=Math.floor((j+.5)*W.length/G.length)
     groups.push({j:j+1,tag:tags[0],pos:pos+1,lo:Math.max(0,pos-r),hi:Math.min(W.length-1,pos+r)})
   }
   if(groups.length)probes.push({id,tablet,speech,groups})
 }
 const bits=Array.from({length:16},(_,i)=>i.toString(2).split('1').length-1)
 function scores(randomize){
   const votes=[new Uint8Array(words.length),new Uint8Array(words.length)]
   for(const {tablet,speech,groups} of probes){
     const shift=randomize?Math.floor(rand()*speech.length):0
     for(const {tag,lo,hi} of groups){
       const a=votes[Number(tag===84)]
       for(let j=lo;j<=hi;j++)for(const k of speech[(j+shift)%speech.length])a[k]|=1<<tablet
     }
   }
   const values=words.map((_,i)=>Math.min(bits[votes[0][i]],bits[votes[1][i]]))
   return {votes,values,max:Math.max(...values)}
 }
 const {votes,values,max}=scores(false)
 const nullMax=[0,0,0,0,0]
 for(let k=0;k<N;k++)nullMax[scores(true).max]++
 const p=x=>(1+nullMax.slice(x).reduce((a,b)=>a+b,0))/(N+1)
 const table=words.map((x,i)=>({word:dic[x],support:votes.map(v=>Array.from('ABCE').filter((_,j)=>v[i]&(1<<j)).join('')),min:values[i],adjusted:p(values[i])}))
 const observations=probes.flatMap(({id,groups,speech})=>groups.map(({j,tag,pos,lo,hi})=>({
   id,group:j,tag,pos,window:[lo+1,hi+1],terms:[...new Set(speech.slice(lo,hi+1).flat().map(i=>dic[words[i]]))]
 })))
 return {radius:r,observations,max,nullMax,adjusted:p(max),table,passed:table.filter(z=>z.min>=2&&z.adjusted<.05).map(z=>z.word)}
}
const results=editions.map(e=>[analyze(e,1),analyze(e,0)])
const shared=results[0][0].passed.filter(w=>results[1][0].passed.includes(w))
console.log(JSON.stringify({seed,N,shared,results},null,1))

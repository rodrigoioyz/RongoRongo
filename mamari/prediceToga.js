'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function test(lines,held){
 const train=new Map(),out=new Map()
 let nTrain=0,nTest=0
 const ids=new Set()
 for(const [id,w,g]of lines){
  if(!'ABE'.includes(id[0]))continue
  const test=id[0]===held,t=test?out:train
  const groups=[]
  for(const [j,r]of g.entries()){
   const a=r.map(Math.abs)
   if(a.some((v,k)=>v===4&&a[k+1]===64))groups.push(Math.floor((j+.5)*w.length/g.length))
  }
  for(const word of new Set(w.flat())){
   if(!t.has(word))t.set(word,{word,hit:0,expected:0,lines:0})
   const o=t.get(word)
   if(!groups.length)continue
   o.lines++
   const pos=w.flatMap((s,i)=>s.includes(word)?[i]:[])
   for(const c of groups){
    const shifts=new Set()
    for(const p of pos)for(let i=Math.max(c-1,0);i<=Math.min(c+1,w.length-1);i++)shifts.add((i-p+w.length)%w.length)
    o.expected+=shifts.size/w.length
    if(shifts.has(0))o.hit++
   }
  }
  if(test){nTest+=groups.length;if(groups.length)ids.add(id)}
  else nTrain+=groups.length
 }
 const score=o=>o.hit-o.expected
 const rank=[...train.values()].sort((x,y)=>score(y)-score(x)||x.word-y.word)
 const result=word=>out.get(word)??{word,hit:0,expected:0,lines:0}
 return {held,nTrain,nTest,testLines:ids.size,vocabulary:rank.length,top:rank.slice(0,5),
  winner:result(rank[0].word),togaRank:rank.findIndex(o=>o.word===93)+1,toga:result(93)}
}
console.log(JSON.stringify(editions.map(lines=>[...'ABE'].map(t=>test(lines,t))),null,2))

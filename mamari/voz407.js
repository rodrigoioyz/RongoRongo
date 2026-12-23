'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function analyze(lines,tag,word,r,exclude){
 const rows=[]
 let hist=[1]
 for(const [id,w,g] of lines){
  if(id[0]!=='B'||(exclude&&g.flat().includes(607)))continue
  const groups=g.flatMap((a,j)=>tag.includes(a[0])||a.some(x=>tag.includes(x))?[j]:[])
  if(!groups.length)continue
  const centers=groups.map(j=>Math.floor((j+.5)*w.length/g.length))
  const positions=w.flatMap((a,i)=>a.includes(word)?[i]:[])
  function scores(shift){
   return centers.map(c=>positions.some(p=>Math.abs((p+shift)%w.length-c)<=r))
  }
  const freq=Array(groups.length+1).fill(0)
  for(let k=0;k<w.length;k++)freq[scores(k).filter(Boolean).length]++
  const newHist=Array(hist.length+groups.length).fill(0)
  hist.forEach((x,i)=>freq.forEach((y,j)=>newHist[i+j]+=x*y/w.length))
  hist=newHist
  rows.push({id,groups:groups.map(j=>j+1),centers:centers.map(x=>x+1),positions:positions.map(x=>x+1),found:scores(0),freq})
 }
 const flags=rows.flatMap(o=>o.found),hits=flags.filter(Boolean).length
 return {tag,word:dic[word],r,exclude,hits,n:flags.length,p:flags.length?Math.min(1,hist.slice(hits).reduce((x,y)=>x+y,0)):null,rows}
}
assert.equal(dic[40],'manu')
assert.equal(dic[28],'tagata')
console.log(JSON.stringify(editions.map(lines=>[3,1,0].flatMap(r=>[40,28].flatMap(w=>[[307,407],[307],[407],[300,400,600]].flatMap(t=>[false,true].map(e=>analyze(lines,t,w,r,e)))))),null,2))

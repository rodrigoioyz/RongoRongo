'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
const keys={ihe:95,toga:93,tuu:1,tu:53}
function match(lines,tag,r){
 const rows=[],other=tag===4?64:4
 for(const [id,w,g]of lines){
  const center=i=>Math.floor((i+.5)*w.length/g.length)
  const pool=g.map(a=>a.map(Math.abs))
  const indices=pool.flatMap((a,j)=>a.includes(tag)&&!a.includes(other)&&!a.includes(0)&&!a.includes(999)?[j]:[])
  function record(j){
   const c=center(j)
   const words=w.slice(Math.max(0,c-r),c+r+1).flat()
   return {g:j+1,a:pool[j],center:c+1,found:Object.keys(keys).filter(k=>words.includes(keys[k]))}
  }
  const trials=[]
  for(const [j,a] of pool.entries())if(a.join()==='4,64'){
    const allowed=indices.filter(i=>Math.abs(center(i)-center(j))>2*r)
    const near=Math.min(...allowed.map(i=>Math.abs(i-j)))
    const controls=allowed.filter(i=>Math.abs(i-j)===near).map(record)
    trials.push({target:record(j),controls})
  }
  if(trials.length)rows.push({id,trials})
 }
 const matched=rows.filter(o=>o.trials.some(t=>t.controls.length))
 const scores={}
 for(const word of Object.keys(keys)){
  const votes={plus:[],minus:[],tie:[]}
  for(const {id,trials}of matched){
   let value=0
   for(const {target,controls}of trials)if(controls.length){
    value+=Number(target.found.includes(word))-controls.filter(c=>c.found.includes(word)).length/controls.length
   }
   votes[value>0?'plus':value<0?'minus':'tie'].push(id)
  }
  scores[word]=votes
 }
 return {tag,r,lines:matched.length,scores,...(r===1?{rows}:{})}
}
function ihe(lines,area,r){
 let hist=[1],rows=[]
 for(const [id,w,g]of lines){
  if(id==='Br6'||!area.includes(id[0]))continue
  const c=g.flatMap((a,j)=>a.length===1&&Math.abs(a[0])===4?[Math.floor((j+.5)*w.length/g.length)]:[])
  if(!c.length)continue
  const pos=w.flatMap((s,i)=>s.includes(95)?[i]:[])
  const count=k=>c.filter(x=>pos.some(p=>Math.abs(x-(p+k)%w.length)<=r)).length
  const f=Array(c.length+1).fill(0)
  for(let i=0;i<w.length;i++)f[count(i)]++
  const z=Array(hist.length+c.length).fill(0)
  hist.forEach((a,i)=>f.forEach((b,j)=>z[i+j]+=a*b/w.length))
  hist=z
  rows.push({id,hit:count(0),n:c.length})
 }
 const hit=rows.reduce((v,o)=>v+o.hit,0)
 return {area,r,n:hist.length-1,hit,expected:hist.reduce((a,b,i)=>a+i*b,0),tail:Math.min(1,hist.slice(hit).reduce((a,b)=>a+b,0)),rows}
}
console.log(JSON.stringify(editions.map(lines=>({matches:[1,0,3].flatMap(r=>[4,64].map(t=>match(lines,t,r))),ihe:[1,0,3].flatMap(r=>['BCE','B','C','E'].map(a=>ihe(lines,a,r)))})),null,2))

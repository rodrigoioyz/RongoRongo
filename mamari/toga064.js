'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function study(lines,kind,r){
 const detail=[]
 let distribution=[1]
 for(const [id,w,g]of lines){
  if(id.startsWith('C'))continue
  const positions=w.flatMap((a,i)=>a.includes(93)?[i]:[])
  const groups=[]
  for(const [j,row]of g.entries()){
   const a=row.map(Math.abs),pair=a.some((v,k)=>v===4&&a[k+1]===64)
   const type=pair?'pair':a.includes(64)&&!a.includes(4)?'only64':a.includes(4)&&!a.includes(64)?'only4':null
   if(kind==='exact'?a.join()!=='4,64':kind!==type)continue
   groups.push({j:j+1,a,c:Math.floor((j+.5)*w.length/g.length)+1})
  }
  if(!groups.length)continue
  const count=k=>groups.filter(({c})=>positions.some(p=>Math.abs((p+k)%w.length+1-c)<=r)).length
  const freq=Array(groups.length+1).fill(0)
  for(let k=0;k<w.length;k++)freq[count(k)]++
  const next=Array(distribution.length+groups.length).fill(0)
  distribution.forEach((x,i)=>freq.forEach((y,j)=>next[i+j]+=x*(y/w.length)))
  distribution=next
  detail.push({id,n:groups.length,hit:count(0),groups,segments:positions.map(x=>x+1),freq})
 }
 const n=detail.reduce((s,o)=>s+o.n,0),hit=detail.reduce((s,o)=>s+o.hit,0)
 return {kind,r,n,hit,expected:distribution.reduce((s,p,k)=>s+p*k,0),
  tail:n===0?null:Math.min(1,distribution.slice(hit).reduce((x,y)=>x+y,0)),
  nLines:detail.length,sameLine:detail.filter(o=>o.segments.length).length,
  tablets:Object.fromEntries(['A','B','E'].map(t=>[t,detail.filter(o=>o.id.startsWith(t)).reduce(([a,b],o)=>[a+o.hit,b+o.n],[0,0])])),
  ...(r===1?{detail}:{})}
}
for(const lines of editions)assert.deepEqual(lines.find(x=>x[0]==='Cb2')[1][21],[93])
console.log(JSON.stringify(editions.map(lines=>['pair','exact','only64','only4'].flatMap(k=>[1,0,3].map(r=>study(lines,k,r)))),null,2))

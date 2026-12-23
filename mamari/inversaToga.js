'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function analyze(lines){
 const map=new Map()
 for(const [id,w,g]of lines){
  const pairs=g.flatMap((a,i)=>a.some((x,k)=>Math.abs(x)===4&&Math.abs(a[k+1])===64)?[i+1]:[])
  for(const [i,s]of w.entries()){
   if(!s.includes(93))continue
   const key=s.join('.'),j=Math.floor((i+.5)*g.length/w.length)
   const o={id,segment:i+1,pairs,g:j+1,a:g[j],context:g.slice(Math.max(0,j-3),j+4),missing:g.flat().includes(0)}
   if(!map.has(key))map.set(key,[])
   map.get(key).push(o)
  }
 }
 const same=[],cross=[]
 for(const [key,items]of map)for(const [i,x]of items.entries())for(const y of items.slice(i+1)){
  if(x.id===y.id)continue
  const record={key,x,y}
  if(x.id[0]===y.id[0])same.push(record)
  else cross.push(record)
 }
 return {types:map.size,same,cross}
}
console.log(JSON.stringify(editions.map(analyze),null,2))

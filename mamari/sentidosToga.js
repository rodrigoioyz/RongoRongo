'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function test(lines,exact){
 const rows=[]
 for(const [id,w,g]of lines){
  const targets=w.flatMap((s,i)=>s.includes(93)?[{position:i+1,tuu:s.includes(1),tu:s.includes(53),solo:s.length===1}]:[])
  if(!targets.length)continue
  const groups=g.map(a=>a.map(Math.abs))
  const has=groups.some(a=>exact?a.join()==='4,64':a.some((x,i)=>x===4&&a[i+1]===64))
  rows.push({id,has,any4:groups.flat().includes(4),any64:groups.flat().includes(64),targets})
 }
 const stats=[]
 for(const area of ['ABCE','A','B','C','E'])for(const has of [true,false]){
  const sample=rows.filter(o=>o.has===has&&area.includes(o.id[0])),all=sample.flatMap(o=>o.targets)
  const tally=k=>[sample.filter(o=>o.targets.some(x=>x[k])).length,all.filter(x=>x[k]).length]
  stats.push({area,has,n:[sample.length,all.length],tuu:tally('tuu'),tu:tally('tu'),solo:tally('solo')})
 }
 return {exact,stats,rows}
}
console.log(JSON.stringify(editions.map(lines=>[false,true].map(b=>test(lines,b))),null,2))

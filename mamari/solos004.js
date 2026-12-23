'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
const tests={tuu:[1],tu:[53],toga:[93],tuuToga:[1,93],tuToga:[53,93],ihe:[95]}
function category(a){
 const k=a.join()
 if(k==='4,64')return 'pair'
 if(k==='4'||k==='64')return k
 if(a.includes(0)||a.includes(999))return null
 if(a.length===2&&a[0]===4&&!a.includes(64))return '4.X'
 if(a.length===2&&a[1]===64&&!a.includes(4))return 'X.64'
 return null
}
function analyze(lines){
 const probes=[]
 for(const [id,w,g]of lines){
  const has=g.some(row=>row.some((v,i)=>Math.abs(v)===4&&Math.abs(row[i+1])===64))
  for(const [j,row]of g.entries()){
   const a=row.map(Math.abs),kind=category(a)
   if(!kind)continue
   const pos=Math.floor((j+.5)*w.length/g.length)
   const d={}
   for(const [k,terms]of Object.entries(tests)){
    const ix=w.flatMap((s,i)=>terms.every(t=>s.includes(t))?[i]:[])
    d[k]=ix.length?Math.min(...ix.map(i=>Math.abs(pos-i))):null
   }
   probes.push({id,g:j+1,kind,a,has,pos:pos+1,d})
  }
 }
 function summarize(items){
  return {n:items.length,lines:new Set(items.map(o=>o.id)).size,tablets:[...new Set(items.map(o=>o.id[0]))],
    values:Object.fromEntries(Object.keys(tests).map(k=>[k,[0,1,3,Infinity].map(r=>items.filter(o=>o.d[k]!==null&&o.d[k]<=r).length)]))}
 }
 const results={}
 for(const k of ['pair','4','64','4.X','X.64']){
  const list=probes.filter(o=>o.kind===k)
  results[k]={all:summarize(list),unexposed:summarize(list.filter(o=>!o.has))}
 }
 return {results,probes}
}
console.log(JSON.stringify(editions.map(analyze),null,2))

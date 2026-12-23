'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function test(lines){
 const hits=[]
 for(const [id,w,g]of lines)if(!['Bv12','Ev6'].includes(id)){
  const pos=w.flatMap((s,i)=>s.includes(93)?[i+1]:[])
  for(const [j,row]of g.entries()){
   const a=row.map(Math.abs)
   if(!a.some((v,k)=>v===4&&a[k+1]===4))continue
   const center=1+Math.floor((j+.5)*w.length/g.length)
   hits.push({id,g:j+1,a,exact:a.length===2,center,pos,near:pos.some(p=>Math.abs(p-center)<=1)})
  }
 }
 return hits
}
function graphic(lines){
 const doubles=[],others=[]
 for(const [id,g]of lines){
  if(['Bv12','Bb12','Ev6','Eb6'].includes(id))continue
  for(const [i,row]of g.entries()){
   const key=row.map(Math.abs).join()
   if(!['4,4','4,64'].includes(key))continue
   const l=g.slice(0,i).flat().slice(-2).map(Math.abs),r=g.slice(i+1).flat().slice(0,2).map(Math.abs)
   const o={id,g:i+1,l,r}
   if(key==='4,4')doubles.push(o)
   else others.push(o)
  }
 }
 function env(o,n){
  const a=o.l.slice(-n).concat(o.r.slice(0,n))
  return a.length===2*n&&a.every(readable)?a.join():null
 }
 const comparisons=[1,2].map(n=>{
  const eligible=doubles.filter(o=>env(o,n))
  return {n,eligible:eligible.length,matches:eligible.flatMap(x=>others.filter(y=>env(y,n)===env(x,n)).map(y=>({x,y})))}
 })
 return {doubles,comparisons}
}
console.log(JSON.stringify({voice:editions.map(test),corpus:[D1,D2].map(graphic)},null,2))

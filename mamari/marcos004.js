'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const valid=a=>a.length>0&&a.every(readable)
function classify(a){
 const k=a.join('.')
 if(k==='4.64')return 'pair'
 if(!valid(a))return 'unknown'
 if(k==='4'||k==='64')return k
 if(a.length===2&&a[0]===4)return '4.X'
 if(a.length===2&&a[1]===64)return 'X.64'
 return 'other'
}
function scan(lines){
 const all=[],split=[]
 for(const [id,g] of lines){
  const rows=g.map(a=>a.map(Math.abs))
  for(const [j,a] of rows.entries()){
   const left=rows.slice(0,j).flat().slice(-2),right=rows.slice(j+1).flat().slice(0,2)
   const o={id,g:j+1,a,left,right,L:rows[j-1]??[],R:rows[j+1]??[]}
   all.push(o)
   if(a.at(-1)===4&&right[0]===64)split.push(o)
  }
 }
 const pairs=all.filter(o=>classify(o.a)==='pair')
 function key(o,mode){
  const n=mode==='four'?2:1
  const l=mode==='groups'?o.L:o.left.slice(-n),r=mode==='groups'?o.R:o.right.slice(0,n)
  if(l.length<n||r.length<n||!valid(l)||!valid(r))return null
  return l.join('.')+'|'+r.join('.')
 }
 function test(mode){
  const k=new Map(),cases=[],counts={}
  for(const p of pairs){
   const v=key(p,mode)
   if(!v)continue
   if(!k.has(v))k.set(v,[])
   k.get(v).push(p)
  }
  for(const a of all){
   const v=key(a,mode),type=classify(a.a)
   if(type==='pair'||!k.has(v))continue
   counts[type]=(counts[type]??0)+1
   cases.push({v,type,targets:k.get(v).map(p=>[p.id,p.g]),alternative:a})
  }
  return {mode,n:[...k.values()].flat().length,contexts:k.size,counts,cases}
 }
 return {pairs,split,tests:['four','groups','two'].map(test)}
}
console.log(JSON.stringify([D1,D2].map(scan),null,2))

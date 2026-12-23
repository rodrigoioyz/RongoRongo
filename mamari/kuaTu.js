'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function test(lines){
 const groups=[],inverse=[]
 for(const [id,w,g]of lines){
  if(id==='Cb4')continue
  const pos=w.flatMap((a,i)=>a.join()==='16,53'?[i+1]:[])
  const row=[]
  for(const [j,a] of g.entries())if(a.map(Math.abs).includes(64)){
    const center=1+Math.floor((j+.5)*w.length/g.length)
    const d=pos.length?Math.min(...pos.map(p=>Math.abs(center-p))):null
    const item={id,g:j+1,a,center,pos,d,context:g.slice(Math.max(0,j-2),j+3)}
    groups.push(item)
    row.push(item)
  }
  for(const p of pos){
    const dist=t=>t.length?Math.min(...t.map(o=>Math.abs(o.center-p))):null
    inverse.push({id,p,simple:dist(row.filter(o=>o.a.length===1)),compound:dist(row.filter(o=>o.a.length>1))})
  }
 }
 const summary=[]
 for(const outside of [false,true])for(const simple of [true,false]){
  const ok=o=>!outside||o.id[0]!=='C'
  const a=groups.filter(o=>ok(o)&&(o.a.length===1)===simple),b=inverse.filter(ok)
  const tally=d=>[1,0,3].map(r=>d.filter(x=>x!==null&&x<=r).length)
  summary.push({outside,simple,n:a.length,hits:tally(a.map(o=>o.d)),m:b.length,reverse:tally(b.map(o=>simple?o.simple:o.compound))})
 }
 return {summary,groups,inverse}
}
for(const l of editions)assert.equal(l.find(x=>x[0]==='Cb4')[1][16].join(),'16,53')
console.log(JSON.stringify(editions.map(test),null,2))

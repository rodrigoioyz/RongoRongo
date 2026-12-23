'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
function score(hits){
 const ok=hits.filter(h=>h.result==='acierto')
 const n=hits.filter(h=>['acierto','fallo'].includes(h.result))
 return {correct:ok.length,n:n.length,uncertain:hits.filter(h=>h.result==='incierto').length,
 edge:hits.filter(h=>h.result==='borde').length,families:[...new Set(n.map(h=>family(h.id)))],
 bar:n.filter(h=>h.actual===1).length}
}
function test(lines,length){
 const cases=[],targetH=[]
 for(const [id,g] of lines){
  const a=flatten(g),v=a.map(p=>p.v)
  let lastEnd=-1
  for(let i=0;i+length<=v.length;i++){
   const prefix=v.slice(i,i+length),abc=prefix.slice(0,3)
   if(new Set(abc).size!==3||!abc.every(readable)||!prefix.every((x,k)=>x===abc[k%3]))continue
   const expected=abc[length%3],actual=v[i+length]??null
   const result=actual===null?'borde':!readable(actual)?'incierto':expected===actual?'acierto':'fallo'
   const h={id,first:i+1,g:a[i].g,abc,expected,actual,result,firstNonoverlap:i>lastEnd}
   if(h.firstNonoverlap)lastEnd=i+length
   if(family(id)!=='HPQ')cases.push(h)
   else if(/^H[ra]3$/.test(id)&&abc.join()==='62,6,1')targetH.push(h)
  }
 }
 return {length,total:score(cases),separated:score(cases.filter(h=>h.firstNonoverlap)),cases,targetH}
}
console.log(JSON.stringify([D1,D2].map(lines=>[8,6].map(n=>test(lines,n))),null,2))

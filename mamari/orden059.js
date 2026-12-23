'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function analyze(lines){
 const hits=[],loose=[]
 for(const [id,w,g] of lines){
  const masked=w.map(row=>row.filter(x=>x!==95&&x!==93))
  for(const step of [1,-1])for(let k=0;k<w.length;k++){
   const m=i=>masked[k+i*step]??[]
   if(!m(0).includes(48)||!m(2).includes(40)||!m(3).length)continue
   const t=m(3),j=t.indexOf(55)
   const item={id,step,anchor:k+1}
   loose.push(item)
   if(j<0||!t.slice(j+1).includes(72))continue
   const projected=[-1,0,1,2,3,4,5].map(i=>{
    const p=k+i*step
    return {segment:p+1,words:w[p]??null}
   })
   hits.push({...item,projected,ihe:projected[0].words?.includes(95)??null,toga:projected[6].words?.includes(93)??null})
  }
 }
 return {hits,loose}
}
assert.deepEqual(editions[0].map(x=>[x[0],x[1]]),editions[1].map(x=>[x[0],x[1]]))
const checks=[]
for(const [i,d]of [D1,D2].entries())for(const [id,label]of [['Ev6',i?'Eb6':'Ev6'],['Bv12',i?'Bb12':'Bv12']]){
 const g=d.find(t=>t[0]===label)[1]
 const v=editions[i].find(t=>t[0]===id)[2]
 const forward=JSON.stringify(g)===JSON.stringify(v)
 const reverse=JSON.stringify(g.slice().reverse())===JSON.stringify(v)
 checks.push({i:i+1,id,label,forward,reverse})
}
console.log(JSON.stringify({checks,...analyze(editions[0])},null,2))

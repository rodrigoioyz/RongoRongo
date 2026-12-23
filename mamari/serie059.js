'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function scan(lines){
 const hits=[]
 for(const [id,g]of lines){
  const v=flatten(g)
  for(let j=0;j+5<=v.length;j++){
   const prefix=v.slice(j,j+5).map(x=>x.v)
   if(!['4,522,700,400,59','4,522,700,600,59'].includes(prefix.join()))continue
   const end=v[j+4].g
   hits.push({id,startGroup:v[j].g,endGroup:end,prefix,context:g.slice(Math.max(0,v[j].g-3),end+5),
    next:v[j+5]?.start?g[end]:null})
  }
 }
 return hits
}
function voice(lines){
 const [,w,g]=lines.find(t=>t[0]==='Bv12')
 const words=w.flatMap((a,i)=>a.includes(95)||a.includes(93)?[{index:i+1,a,inverse:1+Math.floor((i+.5)*g.length/w.length)}]:[])
 const groups=g.flatMap((a,i)=>a.includes(4)?[{index:i+1,a,center:1+Math.floor((i+.5)*w.length/g.length)}]:[])
 return {words,groups,hits:scan(lines.map(([id,w,g])=>[id,g]))}
}
console.log(JSON.stringify({corpus:[D1,D2].map(scan),oral:editions.map(voice)},null,2))

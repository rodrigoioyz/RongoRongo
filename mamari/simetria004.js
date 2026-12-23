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
 const hits=[],variants=[],rightExploratory=[]
 for(const [id,g] of lines){
  const v=flatten(g)
  for(let i=0;i+1<v.length;i++)if(v[i].v===202&&v[i+1].v===280){
    const group=v[i].g-1
    rightExploratory.push({id,group:group+1,context:g.slice(Math.max(0,group-5),group+4)})
  }
  for(const [j,row]of g.entries())if(row.map(Math.abs).join()==='4,6')variants.push({id,g:j+1})
  for(let j=0;j+5<=v.length;j++){
   if(v.slice(j,j+5).map(o=>o.v).join()!=='44,4,49,4,44')continue
   const l=v[j].g-1,r=v[j+4].g-1
   hits.push({id,first:j+1,inner:g.slice(l,r+1),left:v[j].start?g[l-1]??null:'attached',
    right:v[j+5]&&!v[j+5].start?'attached':g[r+1]??null,
    neighborhood:g.slice(Math.max(0,l-3),r+4)})
  }
 }
 return {hits,variants,rightExploratory}
}
console.log(JSON.stringify({corpus:[D1,D2].map(scan),oral:editions.map(lines=>scan(lines.map(([id,w,g])=>[id,g])))},null,2))

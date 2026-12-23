'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const known=[['Bv12','Ev6','Gr2','Kr3','Hv12','Ra5'],['Bb12','Eb6','Ga2','Ka3','Hb12','Rb6']]
const templates=[600,400].map(x=>[4,522,700,x,59])
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
function study(lines,k){
 const anchor=[],control=[],partial=[],total={n:0,prior77:0}
 for(const [id,g] of lines){
  const v=flatten(g).map(o=>o.v)
  if(known[k].includes(id))continue
  for(let i=0;i<v.length;i++){
   if(readable(v[i-1])&&readable(v[i])){total.n++;if(v[i-1]===77)total.prior77++}
   if(v[i]!==34)continue
   const row={id,c:i+1,prev:v[i-1]??null,next:v[i+1]??null,context:v.slice(Math.max(i-4,0),i+5)}
   if(row.next===4)anchor.push(row)
   if(readable(row.prev))control.push(row)
   else partial.push(row)
  }
 }
 return {total,anchor,with77:control.filter(x=>x.prev===77).length,control,partial}
}
console.log(JSON.stringify([D1,D2].map(study),null,2))

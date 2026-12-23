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
function classify(a){
 const out=[]
 for(const t of templates){
  if(a.length===5){
   const diff=a.flatMap((v,i)=>v!==t[i]?[i]:[])
   if(!diff.length)return ['exact']
   if(diff.length===1)out.push((readable(a[diff[0]])?'swap':'gap')+'@'+(diff[0]+1))
  }else if(a.every(readable)){
   const [long,short]=a.length===6?[a,t]:[t,a]
   long.forEach((_,i)=>{if(same(long.filter((v,j)=>i!==j),short))
    out.push((a.length===6?'insert':'omit')+'@'+(i+1))})
  }
 }
 return [...new Set(out)]
}
function scan(lines,k){
 const data=new Map(lines.filter(([id])=>!known[k].includes(id)).map(([id,g])=>[id,flatten(g).map(o=>o.v)]))
 assert.equal(data.size,lines.length-6)
 const hits=[],counts={},cuts=[]
 function check(id,v,boundary=null){
  for(const n of [4,5,6])for(let i=boundary===null?0:Math.max(0,boundary-n+1);i+n<=v.length&&(boundary===null||i<boundary);i++){
   const a=v.slice(i,i+n),key=(boundary===null?'within':'across')+n
   counts[key]=(counts[key]??0)+1
   const label=classify(a)
   if(label.length)hits.push({id,first:i+1,a,label,boundary,context:v.slice(Math.max(0,i-3),i+n+3)})
  }
 }
 for(const [id,v]of data){
  check(id,v)
  const m=id.match(/^([A-Za-z][abrv])(\d+)$/)
  if(!m)continue
  const next=m[1]+(+m[2]+1)
  if(!data.has(next))continue
  cuts.push([id,next])
  check(id+'+'+next,v.concat(data.get(next)),v.length)
 }
 return {lines:data.size,cuts:cuts.length,counts,hits}
}
for(const [a,b]of [[[4,522,700,400,59],'exact'],[[4,522,0,400,59],'gap@3'],[[4,522,700,59],'omit@4'],[[4,522,701,600,59],'swap@3'],[[4,522,700,6,600,59],'insert@4']])assert.ok(classify(a).includes(b))
console.log(JSON.stringify([D1,D2].map(scan),null,2))

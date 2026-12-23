// R079. Los índices de componente y grupo se cuentan desde uno.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const center=v=>[307,607].includes(v)
const left=[65,3,200,4,22],unit=[62,6,1],tail=[...unit,...unit,...unit]
const same=(a,b)=>a.length===b.length&&a.every((v,j)=>v===b[j])
function compare(a,b){
 const result=b.map((v,i)=>!readable(a[i])?'?':a[i]===v?'=':'x').join('')
 return {result,pass:result.includes('x')?false:result.includes('?')?null:true}
}
function scan(lines){
 const figures=[],frames=[],continuations=[],triples=[],other=[]
 for(const [id,g] of lines){
   const t=flatten(g),a=t.map(z=>z.v),source='HP'.includes(id[0])?'HP':id[0]==='Q'?'Q':'other'
   for(const [i,x] of t.entries()){
     const frame=[a[i-2],a[i-1],a[i+1],a[i+2]]
     const site={id,source,position:i+1,group:x.g,v:x.v}
     if(center(x.v))figures.push({...site,frame:frame.every(readable)?frame.join(' '):null,compound:g[x.g-1]})
     if(same(frame,[4,22,62,6]))frames.push({...site,hit:readable(x.v)?center(x.v):null})
     if(same(a.slice(i,i+5),left)){
       const w=a.slice(i+6,i+15)
       continuations.push({...site,middle:a[i+5]??null,w,...compare(w,tail)})
     }
     if(same(a.slice(i,i+9),tail)){
       const previous=a[i-1]??null
       triples.push({...site,previous,hit:readable(previous)?center(previous):null,
         cuts:t.slice(i,i+9).map(z=>Number(z.start)).join('')+Number(t[i+9]?.start??true)})
     }
   }
 }
 for(const h of figures.filter(x=>x.v===607&&x.frame))for(const p of figures.filter(x=>x.v===307&&x.frame===h.frame)){
   if(h.id!==p.id||Math.abs(h.position-p.position)>4)other.push([h.id,h.position,p.id,p.position,h.frame])
 }
 return {lines:lines.length,frames,continuations,triples,other,figures}
}
assert.equal(compare([62,6,0],unit).pass,null)
assert.equal(compare([62,7],unit).pass,false)
assert.equal(scan([['Aa1',[[...left,307,...tail]]]]).continuations[0].pass,true)
assert.equal(scan([['Aa1',[[...left,307]]],['Aa2',[tail]]]).continuations[0].pass,null)
console.log(JSON.stringify([D1,D2].map(scan),null,1))

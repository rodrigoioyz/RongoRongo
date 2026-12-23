// R072. No se completan extremos de línea ni se omiten signos intermedios.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
function measure(lines,external){
 const subset=lines.filter(([id])=>!external||family(id)!=='HPQ')
 const markers=[],pairs=[],relaxed=[],centers=[]
 const same=(g,str)=>g?.join('.')===str
 for(const [id,raw] of subset){
   const g=raw.map(a=>a.map(Math.abs)),t=flatten(g)
   let last=null,prev=null
   for(const [j,x] of g.entries()){
     if(!same(x,'6.3'))continue
     markers.push([id,j+1])
     if(last!==null){
       const inside=g.slice(last+1,j)
       pairs.push({id,from:last+1,to:j+1,inside,starts180:same(inside[0],'180'),
         hit:inside.length===2&&same(inside[0],'180')&&['309','464'].includes(inside[1].join('.'))})
     }
     last=j
   }
   for(const [i,x] of t.entries()){
     if(x.v===6&&t[i+1]?.v===3){
       if(prev!==null){
         const inside=t.slice(prev+2,i).map(o=>o.v)
         relaxed.push({id,first:prev+1,second:i+1,inside,hit:inside.length===2&&inside[0]===180&&[309,464].includes(inside[1])})
       }
       prev=i
     }
     if(x.v===180){
       const j=x.g-1, context=g.slice(Math.max(0,j-1),j+3)
       centers.push({id,group:j+1,pos:i+1,context,
         prior:same(g[j-1],'6.3'),after:same(g[j+2],'6.3'),
         exact:same(g[j-1],'6.3')&&same(g[j],'180')&&['309','464'].includes(g[j+1]?.join('.'))&&same(g[j+2],'6.3')})
     }
   }
 }
 return {external,lines:subset.length,markers,pairs,relaxed,centers}
}
const fixture=[['Hr5',[[6,3],[180],[309],[6,3]]],['Ra3',[[6],[3],[180],[464],[6,3]]],['Cb1',[[6,3],[180],[0],[6,3],[6,3]]]]
assert.equal(measure(fixture,true).pairs.length,2)
assert.equal(measure(fixture,true).relaxed.filter(q=>q.hit).length,1)
assert.equal(measure(fixture,false).centers.filter(q=>q.exact).length,1)
console.log(JSON.stringify([D1,D2].map(lines=>[false,true].map(ex=>measure(lines,ex))),null,1))

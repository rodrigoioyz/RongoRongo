// R073. Cadenas de componentes en orden de inventario, sin cruzar líneas.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
function measure(lines){
 const map=new Map(), pairs=[],support={}
 for(const [id,g] of lines){
   if(!'HP'.includes(id[0]))continue
   const t=flatten(g)
   for(let i=2;i+2<t.length;i++){
     const w=t.slice(i-2,i+3)
     if(!w.every(x=>readable(x.v)))continue
     const frame=w.filter((_,j)=>j!==2).map(x=>x.v).join(' ')
     const cuts=w.map(x=>+x.start).join('')+Number(t[i+3]?.start??true)
     if(!map.has(frame))map.set(frame,[])
     map.get(frame).push({id,i,t,cuts,v:t[i].v})
   }
 }
 const site=a=>[a.id,a.i+1,a.t[a.i].g,a.v]
 for(const [frame,list] of map){
   const binary=new Set(list.map(a=>a.v)).size===2
   for(const a of list.filter(x=>x.id[0]==='H'))for(const b of list.filter(x=>x.id[0]==='P')){
     if(a.v===b.v)continue
     function run(d){
       let n=2
       for(;;){
         const x=a.t[a.i+d*(n+1)]?.v,y=b.t[b.i+d*(n+1)]?.v
         if(!readable(x)||x!==y)return n
         n++
       }
     }
     const left=run(-1),right=run(1),sum=left+right,min=Math.min(left,right)
     const code=[a.v,b.v].sort((x,y)=>x-y).join('/')
     const equalCuts=a.cuts===b.cuts
     if(binary&&equalCuts)(support[code]??=new Set()).add(frame)
     pairs.push({h:site(a),p:site(b),frame,code,binary,equalCuts,left,right,sum,min})
   }
 }
 pairs.sort((a,b)=>b.sum-a.sum)
 const score=pairs.filter(z=>z.code==='309/464').map(z=>Object.fromEntries(['sum','min'].map(k=>[k,{
   value:z[k],above:pairs.filter(x=>x[k]>z[k]).length,tied:pairs.filter(x=>x[k]===z[k]).length}])))
 return {n:pairs.length,frames:new Set(pairs.map(x=>x.frame)).size,score,
   support:Object.fromEntries(Object.entries(support).map(([c,s])=>[c,[...s]])),pairs}
}
const test=[['Hr1',[[1],[2],[309],[3],[4]]],['Pr1',[[1],[2],[464],[3],[4]]]]
assert.equal(measure(test).score[0].sum.value,4)
assert.equal(measure([...test,['Pr2',[[1],[2],[5],[3],[4]]]]).pairs[0].binary,false)
const editions=[D1,D2].map(measure)
const common=Object.entries(editions[0].support).map(([code,f])=>({code,frames:f.filter(s=>editions[1].support[code]?.includes(s))})).filter(x=>x.frames.length>=2)
console.log(JSON.stringify({common,editions},null,1))

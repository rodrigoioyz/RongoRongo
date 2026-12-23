// R074. Los marcos se seleccionaron en R073. No contar las líneas de partida.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const train=/^(H[ra]1|P[ra]1|H[vb]4|P[vb]6)$/
const goals={H:84,P:56},frames=['306 3 4 280','200 451 34 700','9 244 204 74']
function scan(lines){
 const external=[],sites={H:[],P:[]}
 for(const [id,g] of lines){
   if(train.test(id))continue
   const t=flatten(g),object=id[0]
   for(const [i,x] of t.entries()){
     const row={id,group:x.g,pos:i+1,v:x.v}
     const flank=[t[i-1]?.v,t[i+1]?.v]
     if(sites[object]){
       sites[object].push({...row,flank:flank.every(readable)?flank.join(' '):null})
     }else{
       const frame=[t[i-2]?.v,...flank,t[i+2]?.v].join(' ')
       if(frames.includes(frame))external.push({...row,frame,related:object==='Q',hit:readable(x.v)?[56,84].includes(x.v):null})
     }
   }
 }
 const main={},matches=[]
 for(const a of ['H','P']){
   const b=a==='H'?'P':'H'
   const rows=sites[a].filter(x=>[56,84].includes(x.v))
   main[a]={rows,hits:rows.filter(x=>x.v===goals[a]).length,n:rows.length}
   for(const x of rows.filter(x=>x.v===goals[a])){
     const candidates=x.flank?sites[b].filter(y=>y.flank===x.flank):[]
     const status=!x.flank?'unreadable':!candidates.length?'missing':candidates.length>1?'ambiguous':
       !readable(candidates[0].v)?'unknown':candidates[0].v===goals[b]?'hit':'error'
     matches.push({source:x,guess:goals[b],candidates,status})
   }
 }
 const h=main.H,p=main.P
 const count84=h.hits+(p.n-p.hits),n=h.n+p.n
 return {external,main,matches,score:{n,hits:h.hits+p.hits,count84,count56:n-count84,baseline:Math.max(count84,n-count84)}}
}
const test=scan([['Hr1',[[5,84,2]]],['Hv5',[[5,84,2]]],['Pv7',[[5,56,2]]],['Qr4',[[306,3,0,4,280]]]])
assert.equal(test.score.n,2)
assert.deepEqual(test.matches.map(t=>t.status),['hit','hit'])
assert.equal(test.external[0].hit,null)
assert.equal(scan([['Hv5',[[5,84,2]]],['Pv7',[[5,0,2,5,56,2]]]]).matches[0].status,'ambiguous')
console.log(JSON.stringify([D1,D2].map(scan),null,1))

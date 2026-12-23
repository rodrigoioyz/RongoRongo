// R070. Comparar sin interpolar y sin cruzar líneas.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const good=a=>a!==undefined&&a.every(readable)
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
function extend(a,i,b,j,dir){
  const same=[]
  for(let k=1;;k++){
    const x=a[i+dir*k],y=b[j+dir*k]
    const stop=!x||!y?'edge':!good(x)||!good(y)?'unknown':!equal(x,y)?'different':null
    if(stop)return {length:same.length,stop,x:x??null,y:y??null,shared:dir===1?same:same.reverse()}
    same.push(x)
  }
}
function measure(lines){
  const raw=[]
  for(const [id,g] of lines){
    const groups=g.map(a=>a.map(Math.abs)),t=flatten(groups),f=t.map(x=>[x.v])
    for(const [i,x] of t.entries())if([309,464].includes(x.v)){
      raw.push({id,group:x.g,pos:i+1,v:x.v,context:groups.slice(Math.max(0,x.g-4),x.g+3),groups,f})
    }
  }
  const matches=[]
  for(const [i,a] of raw.entries())for(const b of raw.slice(i+1)){
    if(a.id===b.id||![a.v,b.v].includes(464))continue
    const sides=(x,p,y,q)=>[-1,1].map(d=>extend(x,p-1,y,q-1,d))
    const signs=sides(a.f,a.pos,b.f,b.pos),groups=sides(a.groups,a.group,b.groups,b.group)
    matches.push({a:a.id+' G'+a.group,b:b.id+' G'+b.group,centers:[a.v,b.v],signs,groups,
      eligible:signs.every(z=>z.length>=2)})
  }
  return {rows:raw.map(({f,groups,...row})=>row),matches:matches.filter(m=>m.eligible),
    controls:matches.filter(m=>!m.eligible).map(({a,b,centers,signs,groups})=>({a,b,centers,
      lengths:signs.map(s=>s.length),groupLengths:groups.map(s=>s.length),stops:signs.map(s=>s.stop)}))}
}
assert.deepEqual(extend([[0],[3],[1]],2,[[5],[3],[2]],2,-1),{length:1,stop:'unknown',x:[0],y:[5],shared:[[3]]})
assert.equal(extend([[1],[2]],0,[[3],[2]],0,1).stop,'edge')
assert.equal(extend([[1],[2,3]],0,[[3],[2]],0,1).stop,'different')
console.log(JSON.stringify([D1,D2].map(measure),null,1))

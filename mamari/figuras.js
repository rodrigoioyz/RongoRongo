// R069. Los índices de grupo y de componente de línea empiezan en 1.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
function scan(lines,r,allHPQ){
  const kept=lines.filter(([id])=>!(allHPQ?family(id)==='HPQ':excluded.test(id)))
  const counts=Object.fromEntries(target.map(v=>[v,{total:0,edge:0,unknown:0,eligible:0}]))
  const map=new Map()
  for(const [id,g] of kept){
    const t=flatten(g)
    for(let i=0;i<t.length;i++){
      const {v,g:group}=t[i],c=counts[v]
      if(c)c.total++
      if(i<r||i+r>=t.length){if(c)c.edge++;continue}
      const w=t.slice(i-r,i+r+1)
      const frame=w.filter((_,k)=>k!==r).map(z=>z.v)
      if(!frame.every(readable)){if(c)c.unknown++;continue}
      if(c)c.eligible++
      const cuts=w.map(z=>+z.start).join('')+Number(t[i+r+1]?.start??true)
      const key=frame.join(' ')
      if(!map.has(key))map.set(key,[])
      map.get(key).push({id,pos:i+1,group,v,cuts})
    }
  }
  const matches=[],singles=[],qualified=[]
  for(const [frame,rows] of map){
    const f=rows.filter(z=>target.includes(z.v))
    if(!f.length)continue
    const pairs=[]
    for(const [i,a] of f.entries())for(const b of f.slice(i+1)){
      if(a.id===b.id&&Math.abs(a.pos-b.pos)<=2*r)continue
      const kind=a.id[0]===b.id[0]?'piece':family(a.id)===family(b.id)?'related':'across'
      const codes=[a.v,b.v].sort().join('/')
      const equal=a.cuts===b.cuts
      const pass=a.v!==b.v&&kind==='across'&&equal&&rows.every(z=>!readable(z.v)||[a.v,b.v].includes(z.v))
      if(pass)qualified.push(codes+' '+frame)
      pairs.push({a:rows.indexOf(a),b:rows.indexOf(b),kind,codes,equal,pass})
    }
    if(pairs.length)matches.push({frame,rows,pairs})
    else singles.push({frame,targets:f,otherCenters:rows.filter(z=>!target.includes(z.v)).map(z=>z.v)})
  }
  return {r,allHPQ,lines:kept.length,counts,matches,singles,qualified:[...new Set(qualified)]}
}
const fixture=[['Ar1',[[1],[2],[209],[3],[4]]],['Br1',[[1],[2],[309],[3],[4]]]]
assert.deepEqual(scan(fixture,2,false).qualified,['209/309 1 2 3 4'])
for(const line of [['Br1',[[1,2],[309],[3],[4]]],['Hr2',[[1],[2],[309],[3],[4]]],['Br1',[[0],[2],[309],[3],[4]]]])
  assert.equal(scan([fixture[0],line],2,false).qualified.length,0)
assert.equal(scan([...fixture,['Er1',[[1],[2],[208],[3],[4]]]],2,false).qualified.length,0)
const editions=[D1,D2].map(lines=>[false,true].flatMap(all=>[2,1].map(r=>scan(lines,r,all))))
const common=editions[0][0].qualified.filter(k=>editions[1][0].qualified.includes(k))
const pass=common.some(k=>common.filter(z=>z.split(' ')[0]===k.split(' ')[0]).length>=2)
console.log(JSON.stringify({pass,common,editions},null,1))

// R063. Molde = grupo menos un componente. Mantener el orden de los demás.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=[77,78,79], pairs=['77/78','77/79','78/79']
const valid=g=>g.length>1&&!g.includes(0)&&g.filter(c=>family.includes(c)).length===1
const unique=a=>[...new Set(a)].sort((x,y)=>x-y)
function scan(lines,edition){
  const sample=lines.filter(([id])=>!/^[ABCE]/.test(id))
  const groups=sample.flatMap(([id,G])=>G.flatMap((g,i)=>g.length>1&&!g.includes(0)?[{id,i:i+1,g}]:[]))
  const entries=groups.filter(t=>valid(t.g)).map(({id,i,g})=>{
    const k=g.findIndex(c=>family.includes(c))
    return {id,i,code:g[k],k,base:g.filter((_,j)=>j!==k).join('.')}
  })
  const cases=[]
  for(const [idx,a] of entries.entries()) for(const b of entries.slice(idx+1)){
    if(a.id===b.id||a.base!==b.base) continue
    const m=a.base.split('.').length
    const kind=a.k===b.k?'igual':Math.min(a.k,b.k)===0&&Math.max(a.k,b.k)===m?'extremos':null
    if(!kind||kind==='igual'&&a.code===b.code) continue
    const slots=unique([a.k,b.k])
    const allowed=unique(groups.flatMap(({g})=>g.length!==m+1?[]:
      slots.flatMap(s=>g.filter((_,j)=>s!==j).join('.')===a.base?[g[s]]:[])))
    const pair=[a.code,b.code].sort((x,y)=>x-y).join('/')
    cases.push({kind,base:a.base,pair,a,b,allowed,exclusive:a.code!==b.code&&allowed.length===2})
  }
  const coverage=family.map(code=>{
    const rows=entries.filter(t=>t.code===code)
    return {code,n:rows.length,bases:new Set(rows.map(t=>t.base)).size,lines:new Set(rows.map(t=>t.id)).size}
  })
  return {edition:edition+1,lines:sample.length,coverage,cases,entries}
}
assert.equal(valid([78]),false)
assert.equal(valid([0,78]),false)
assert.equal(valid([78,78]),false)
const fixture=scan([['X1',[[78,4],[1,77],[6,78]]],['Y2',[[4,77],[1,79],[78,6]]],['Z3',[[1,2]]],['A1',[[4,7]]]],0)
assert.deepEqual(fixture.cases.map(x=>[x.kind,x.pair,x.exclusive]),[['extremos','77/78',true],['igual','77/79',false],['extremos','78/78',false]])
const editions=M.map(scan)
const tests=pairs.map(pair=>{
  const accepted=editions.map(d=>new Set(d.cases.filter(x=>x.pair===pair&&x.exclusive).map(x=>x.base)))
  const shared=[...accepted[0]].filter(s=>accepted[1].has(s))
  return {pair,shared,pass:shared.length>=2}
})
console.log(JSON.stringify({editions,tests},null,2))

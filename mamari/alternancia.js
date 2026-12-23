// R059. Identificar discrepancias de catálogo sin fusionar signos.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const source=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(source.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function run(lines,k){
  const tahua=['Aa5','Ab7'].map(id=>{
    const g=new Map(lines).get(id), f=g.flat(),i=f.indexOf(451)
    return {id,start:i+1,codes:f.slice(i,i+10)}
  })
  assert.equal(tahua[0].codes.filter((x,j)=>x===tahua[1].codes[j]).length,8)
  const cases=(k?['Bb11','Eb8']:['Bv11','Ev8']).map(id=>{
    const g=new Map(lines).get(id)
    return {id,groups:g.flatMap((t,i)=>t.some(x=>[275,376,77,78,459,206].includes(x))?
      [{index:i+1,t,prev:g[i-1],next:g[i+1]}]:[]),hits:g.filter(t=>t.includes(77)&&(t.includes(275)||t.includes(376))).length}
  })
  const outside=lines.filter(([id])=>!id.startsWith('A'))
  const matches=[]
  for(const [l,r] of [[4,1],[1,4]]){
    const index=new Map()
    for(const [id,g] of outside){
      const f=g.flat()
      for(let i=l;i<f.length-r;i++){
        const w=f.slice(i-l,i+1+r)
        if(w.includes(0)) continue
        w[l]='_'
        const key=w.join('-')
        if(!index.has(key))index.set(key,[])
        index.get(key).push({id,i:i+1,code:f[i]})
      }
    }
    for(const [frame,occ] of index)for(const a of occ.filter(v=>v.code===78)){
      for(const b of occ)if(b.id!==a.id&&b.code!==78)matches.push({frame,a,b})
    }
  }
  return {edition:k+1,tahua,cases,matches}
}
console.log(JSON.stringify(M.map(run),null,2))

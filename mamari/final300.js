// R066. El ancla de R065 no interviene en la selección.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const expected={300:77,304:78}
function measure(lines){
  const rows=[]
  const subset=lines.filter(([id])=>!/^[HPQ]/.test(id))
  for(const [id,groups] of subset){
    const flat=groups.flatMap((g,j)=>g.map((v,k)=>({v,j,k})))
    for(const [i,{v,j,k}] of flat.entries()){
      if(!Object.hasOwn(expected,v))continue
      const next=flat[i+1]?.v??null
      const curve=[77,78,79].includes(next)
      rows.push({id,group:j+1,offset:k+1,signs:groups[j],v,next,curve,
        pair:k===0&&groups[j].length===2,guess:expected[v],hit:next===expected[v]})
    }
  }
  function table(sub){
    return [300,304].map(v=>{
      const a=sub.filter(r=>r.v===v)
      const freq={}
      for(const r of a)freq[r.next]=(freq[r.next]||0)+1
      return {v,total:a.length,curves:a.filter(r=>r.curve).length,hits:a.filter(r=>r.hit).length,freq}
    })
  }
  const main=table(rows.filter(r=>r.pair))
  return {lines:subset.length,main,control:table(rows),covered:main.every(r=>r.curves>0),
    errors:main.reduce((n,r)=>n+r.curves-r.hits,0),rows}
}
const test=measure([['Pr1',[[300,79]]],['Ca1',[[300,77],[304],[78],[300,0],[304]]]])
assert.equal(test.rows.length,4)
assert.equal(test.covered,false)
assert.equal(test.control[1].hits,1)
assert.equal(test.rows.at(-1).next,null)
const editions=M.map(measure)
console.log(JSON.stringify({pass:editions.every(x=>x.covered&&!x.errors),editions},null,2))

// R065. Evaluación retrospectiva. El cero nunca emite un voto.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const anchor=[22,1,62]
function locate(id,g) {
  const f=g.flat(), out=[]
  for(let i=0;i<f.length;i++){
    if(!anchor.every((v,k)=>v===f[i+k]))continue
    const row=Array.from({length:11},(_,j)=>f[i+j-1]??null)
    out.push({id,position:i+1,row,center:row.slice(5,7)})
  }
  return out
}
function vote(pair,target){
  const guess=pair[0]&&pair[0]===pair[1]?pair[0]:null
  const status=!target?'unknown':guess===null?'abstain':target===guess?'hit':'error'
  return {pair,target,guess,status}
}
assert.equal(vote([0,0],3).guess,null)
assert.equal(vote([78,79],0).guess,null)
assert.equal(vote([78,78],79).status,'error')
assert.deepEqual(locate('test',[[22],[1,62]])[0].center,[null,null])
const results=M.map((lines,index)=>{
  const anchors=lines.flatMap(([id,g])=>locate(id,g))
  const ids=Array.from('HPQ',l=>l+(index?'a2':'r2'))
  const trio=ids.map(id=>{
    const hits=anchors.filter(a=>a.id===id)
    assert.equal(hits.length,1)
    assert.ok(!hits[0].row.includes(null))
    return hits[0]
  })
  const outside=anchors.filter(a=>!ids.includes(a.id))
  const tests=trio.flatMap(t=>t.row.map((target,j)=>({
    id:t.id,column:j+1,...vote(trio.filter(z=>z!==t).map(z=>z.row[j]),target)
  })))
  const counts=Object.fromEntries(['hit','error','abstain','unknown'].map(k=>[k,tests.filter(t=>t.status===k).length]))
  const withoutAnchor=tests.filter(t=>t.column<2||t.column>4)
  return {edition:index+1,lines:lines.length,anchors:anchors.length,trio,outside,counts,
    hitsWithoutAnchor:withoutAnchor.filter(t=>t.status==='hit').length,tests}
})
console.log(JSON.stringify(results,null,2))

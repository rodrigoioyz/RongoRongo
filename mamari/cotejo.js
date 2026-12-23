// R051. Comprueba la reconstrucción, sin volver a ajustar las listas de noches.
'use strict'
const fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(read('../experimentos/Viento_lluvia.js').match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const line=dataset=>dataset.find(([name])=>name==='Ca7')[1]
const [a,b]=M.map(line)
const rows=[...read('README.md').matchAll(/^\| G(\d+) \| C(\d+) \| (\d{3}[a-z]?) \|/gm)]
const g=[]
rows.forEach(([,group,id,code],i)=>{
  assert.equal(+id,i+1)
  if(+group===g.length+1) g.push([])
  assert.equal(+group,g.length)
  g.at(-1).push(code)
})
const d1='40-40-40-40-40-40-390.41-378-041-670-8.78.711-40-74f.40-59f-40-390.41-378y-41h-670-8.78.711-44.40-40-143-152-600.390.41-378y-41-670y-8-078.711-40-40*'
assert.equal(g.map(t=>t.map(x=>x.replace(/^0+/,'')).join('.')).join('-'),d1.slice(0,-1).replace(/\b0+(?=\d)/g,''))
assert.deepEqual(g.map(t=>t.map(x=>parseInt(x,10))),a)
const alt=a.map(t=>[...t])
alt.splice(6,2,[390],[41,378])
alt[24]=[390,600,41]
alt.splice(19,1,[8],[78,711])
assert.deepEqual(alt,b)
for(const [edition,groups,ranges] of [['D1',a,[[7,11],[16,20],[25,30]]],['D2',b,[[7,11],[16,21],[26,31]]]]){
  const outside=groups.filter((_,i)=>!ranges.some(([u,v])=>u<=i+1&&i+1<=v))
  assert.equal(outside.length,16)
  assert.equal(outside.flat().filter(x=>x===40).length,13)
  assert.ok(!outside.flat().includes(41))
  for(const [i,[u,v]] of ranges.entries()){
    const f=groups.slice(u-1,v).flat()
    assert.equal(f.length,i===2?9:8)
    assert.deepEqual(f.filter(x=>x!==600),[390,41,378,41,670,8,78,711])
  }
  console.log(edition,groups.length,'grupos',groups.flat().length,'componentes')
}
assert.equal(rows.length,43)
for(const o of O) assert.equal(line(o).length,29)

// R053. Emparejamiento ordenado máximo con margen fijo, sin reutilizar posiciones.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function match(G,W,a,b){
  // Programación dinámica sobre los prefijos de ambas listas de índices.
  let row=Array.from({length:b.length+1},()=>[])
  for(const i of a){
    const prev=row
    row=[[]]
    for(const [k,j] of b.entries()){
      const choices=[prev[k+1],row[k]]
      if(25*Math.abs((2*i+1)*W-(2*j+1)*G)<=4*G*W)choices.push([...prev[k],[i+1,j+1]])
      row.push(choices.reduce((x,y)=>x.length>=y.length?x:y))
    }
  }
  return row.at(-1)
}
assert.equal(match(50,50,[3,4,5],[4]).length,1)
assert.equal(match(50,50,[3,7],[7,11]).length,2)
assert.equal(match(50,50,[3],[8]).length,0)
function line([id,w,g],code,word){
  const a=g.flatMap((t,i)=>t.includes(code)?[i]:[])
  const b=w.flatMap((t,i)=>t.includes(word)?[i]:[])
  const shifts=w.map((_,s)=>match(g.length,w.length,a,b.map(i=>(i+s)%w.length).sort((x,y)=>x-y)))
  const pairs=shifts[0]
  return {id,groups:a.length,segments:b.length,pairs,expected:shifts.reduce((s,x)=>s+x.length,0)/w.length}
}
function run(o,i,code=670,word=109){
  const lines=o.filter(([id])=>/^[ABE]/.test(id)).map(t=>line(t,code,word))
  assert.equal(lines.length,55)
  const summaries=['A','B','E','E sin Er7','ABE'].map(part=>{
    const subset=lines.filter(x=>part==='ABE'||(x.id[0]===part[0]&&(part!=='E sin Er7'||x.id!=='Er7')))
    const groups=subset.reduce((n,x)=>n+x.groups,0)
    const observed=subset.reduce((n,x)=>n+x.pairs.length,0)
    const expected=subset.reduce((n,x)=>n+x.expected,0)
    return {part,n:subset.length,groups,observed,expected,above:observed>expected}
  })
  return {edition:i+1,summaries,pass:summaries.every(x=>x.above),lines}
}
module.exports={O,run}
if(require.main===module) console.log(JSON.stringify(O.map((o,i)=>run(o,i)),null,2))

// R052. Compara candidatos sin utilizar Ca6, Ca7 ni Ca8.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const codes=[390,41,378,670]
function run(e){
  const lines=O[e].filter(([id])=>!['Ca6','Ca7','Ca8'].includes(id))
  assert.equal(lines.length,80)
  // Los triples de O ya emparejan la voz y la edición con el mismo identificador.
  const results=codes.map(code=>{
    const details=[]
    for(const [id,w,g] of lines){
      assert.ok(g.length&&w.length)
      const words=w.map(t=>t.includes(109))
      g.forEach((t,i)=>{
        if(!t.includes(code))return
        // |(2i+1)/2G - (2j+1)/2W| <= 2/25. El cálculo entero incluye el límite exacto.
        const idx=w.flatMap((_,j)=>25*Math.abs((2*i+1)*w.length-(2*j+1)*g.length)<=4*g.length*w.length?[j]:[])
        const shifts=words.map((_,s)=>Number(idx.some(j=>words[(j+s)%w.length])))
        const hits=idx.filter(j=>words[j]).map(j=>j+1)
        const expected=shifts.reduce((a,b)=>a+b,0)/w.length
        assert.equal(Boolean(shifts[0]),hits.length>0)
        details.push({id,group:i+1,window:idx.map(j=>j+1),hits,expected})
      })
    }
    const n=details.length, tablets=[...new Set(details.map(x=>x.id[0]))].sort()
    const observed=details.filter(x=>x.hits.length).length
    const expected=details.reduce((a,b)=>a+b.expected,0)
    return {code,n,tablets,observed,expected,delta:n?(observed-expected)/n:null,eligible:n>=5&&tablets.length>=2,details}
  })
  const score=results.at(-1).delta
  const verdict=results.some(x=>!x.eligible)?'insuficiente':score>0&&results.slice(0,-1).every(x=>x.delta<score)?'supera':'no supera'
  return {edition:e+1,verdict,results}
}
console.log(JSON.stringify([run(0),run(1)],null,2))

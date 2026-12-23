// R054. Se reutiliza R053 para la primera celda de la tabla.
'use strict'
const {O,run}=require('./pares.js')
const baseline=require('./pares.json')
const keys={moe:109,ahi:91,ika:169}
const expected=new Map([[670,'moe'],[8,'ahi'],[711,'ika']])
const results=O.map((o,i)=>[...expected].map(([code,word])=>{
  const cells=Object.entries(keys).map(([target,id])=>{
    const r=code===670&&target==='moe'?baseline[i]:run(o,i,code,id)
    const {groups,observed,expected}=r.summaries.find(s=>s.part==='ABE')
    const tablets=r.summaries.slice(0,3).filter(t=>t.groups>0).map(t=>t.part)
    return {target,groups,tablets,observed,expected,delta:observed-expected,
      pairs:r.lines.filter(t=>t.pairs.length).map(({id,pairs})=>({id,pairs}))}
  })
  const c=cells.find(t=>t.target===word)
  const eligible=c.groups>=5&&c.tablets.length>=2
  const verdict=!eligible?'insuficiente':c.delta>0&&cells.every(t=>t===c||t.delta<c.delta)?'supera':'no supera'
  return {edition:i+1,code,word,verdict,cells}
}))
console.log(JSON.stringify(results,null,2))

// R055. Se conserva el índice original de cada grupo, incluso en el filtro.
'use strict'
const {O,run}=require('./pares.js')
const test=(data,i,filter)=>{
  const masked=data.map(([id,w,g])=>[id,w,g.map(t=>filter&&t.some(x=>[670,8,711].includes(x))?t.filter(x=>x!==78):t)])
  const cells=Object.entries(filter?{rima:70}:{rima:70,moe:109,ahi:91,ika:169}).map(([target,key])=>{
    const {summaries,lines}=run(masked,i,78,key)
    const {groups,observed,expected}=summaries.at(-1)
    const tablets=summaries.slice(0,3).filter(t=>t.groups).map(t=>t.part)
    return {target,groups,tablets,observed,expected,delta:observed-expected,
      details:lines.filter(x=>x.groups)}
  })
  const [r,...other]=cells
  const verdict=r.groups<5||r.tablets.length<2?'insuficiente':
    r.delta>0&&other.every(x=>x.delta<r.delta)?'supera':'no supera'
  return {edition:i+1,filter,verdict,cells}
}
console.log(JSON.stringify(O.flatMap((o,i)=>[test(o,i,false),test(o,i,true)]),null,2))

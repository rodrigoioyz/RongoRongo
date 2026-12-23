'use strict'
const {samples,training,group}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
const usable=g=>g?.length&&g.every(v=>readable(Math.abs(v)))
const form=t=>t.context[1].join('.')
const key=t=>t.id+'W'+t.W
const trace=t=>[t.id,t.W,t.G,t.y]
function unique(a){
 const entries=group(a.filter(t=>['joined','single'].includes(t.kind)),t=>t.id+'G'+t.G)
 return {multiple:entries.filter(([,g])=>g.length>1).map(([,g])=>g.map(trace)),one:entries.filter(([,g])=>g.length===1).map(([,g])=>g[0])}
}
function repeat(a,triple){
 const cases=triple?a.filter(t=>t.context.every(usable)):a
 const rows=group(cases,t=>triple?t.context.map(g=>g.join('.')).join(' '):form(t))
 const out=[]
 for(const [pattern,positions]of rows){
  if(positions.length<2)continue
  const pairs=[0,0,0]
  for(let i=0;i<positions.length;i++)for(let j=0;j<i;j++){
   const x=positions[i],y=positions[j]
   if(!triple&&x.id===y.id)continue
   pairs[x.y+y.y]++
  }
  if(pairs.some(Boolean))out.push({pattern,pairs,places:positions.map(trace)})
 }
 return out
}
function run(r){
 const [a,b]=training.map(d=>unique(samples(d,r)))
 const stable=a.one.filter(x=>b.one.some(y=>key(x)===key(y)&&form(x)===form(y)))
 const exact=stable.filter(x=>b.one.some(y=>key(x)===key(y)&&JSON.stringify(x.context)===JSON.stringify(y.context)))
 const tests=t=>({n:t.length,triple:repeat(t,true),central:repeat(t,false)})
 return {r,conflicts:[a.multiple,b.multiple],individual:[tests(a.one),tests(b.one)],both:{n:stable.length,context:exact.length,triple:repeat(exact,true),central:repeat(stable,false)}}
}
console.log(JSON.stringify([run(0),run(1)],null,2))

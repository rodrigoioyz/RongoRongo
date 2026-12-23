'use strict'
const {training,excluded}=require('./avesVuelo.js')
const {D1,D2}=require('./retornoFormula.js')
function run(d,all,sign,noun){
 const cases=[]
 for(const [id,w,g]of d)for(const [i,row]of g.entries()){
  if(!row.map(Math.abs).includes(sign))continue
  const k=Math.floor((i+.5)*w.length/g.length)
  const loc=fn=>w.flatMap((m,j)=>fn(m)?[j+1]:[])
  const rere=loc(m=>m.includes(39))
  const subject=loc(m=>m.includes(noun))
  const both=loc(m=>m.includes(noun)&&m.includes(39))
  cases.push({id,G:i+1,row,W:k+1,rere,subject,both,near:rere.some(j=>Math.abs(k+1-j)<=1),joint:both.some(j=>Math.abs(k+1-j)<=1)})
 }
 const outside=all.flatMap(([id,g])=>excluded.includes(id)||'ABCE'.includes(id[0])?[]:g.flatMap((row,i)=>row.map(Math.abs).includes(sign)?[[id,i+1,row]]:[]))
 const words=d.flatMap(([id,w])=>w.flatMap((m,j)=>m.includes(39)&&m.includes(noun)?[[id,j+1]]:[]))
 return {sign,noun,cases,outside,words}
}
const {gloss}=require('./lexicoFormula.js')
const assert=require('node:assert/strict')
assert.equal(gloss(148),'mago')
assert.equal(gloss(48),'ariki')
console.log(JSON.stringify(training.map((d,i)=>[[527,48],[737,148]].map(([sign,noun])=>run(d,[D1,D2][i],sign,noun))),null,2))

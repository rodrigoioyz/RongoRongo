'use strict'
const {training,excluded}=require('./avesVuelo.js')
const {D1,D2}=require('./retornoFormula.js')
const frames=g=>g.flatMap((x,i)=>x.join('.')==='2'&&g[i+2]?.join('.')==='2'?[{G:i+2,group:g[i+1],prev:g.slice(Math.max(i-2,0),i)}]:[])
const voice=w=>w.flatMap((m,i)=>m.includes(228)&&w[i+2]?.includes(228)?[{W:i+2,words:w[i+1],prior:w.slice(Math.max(i-2,0),i)}]:[])
const test=g=>g.group.some(t=>[4,22].includes(Math.abs(t)))
function inventory(d,a){
 const rows=d.map(([id,w,g])=>({id,graphics:frames(g),oral:voice(w)})).filter(t=>t.graphics.length||t.oral.length)
 const rest=a.flatMap(([id,g])=>excluded.includes(id)||'ABCE'.includes(id[0])?[]:frames(g).filter(test).map(x=>({id,...x})))
 return {rows,rest,unique:rows.filter(t=>t.graphics.length===1&&t.oral.length===1).map(t=>t.id)}
}
console.log(JSON.stringify(training.map((d,i)=>inventory(d,[D1,D2][i])),null,2))

'use strict'
const {training,excluded}=require('./avesVuelo.js')
const {D1,D2}=require('./retornoFormula.js')
const has=(g,x)=>g?.some(t=>Math.abs(t)===x)
function locate(id,g,w){
 const out=[]
 for(const [i,row]of g.entries()){
  if(!has(row,600))continue
  const examples=[]
  if(has(row,22))examples.push(['I22',i])
  if(has(g[i-1],755))examples.push(['L755',i-1])
  if(has(g[i+1],755))examples.push(['R755',i+1])
  for(const [tag,j]of examples){
   const rec={id,G:i+1,tag,groups:g.slice(Math.min(i,j),Math.max(i,j)+1)}
   if(w){
    const k=Math.floor((i+.5)*w.length/g.length)
    rec.W=k+1
    rec.hits=w.flatMap((m,h)=>Math.abs(k-h)<=1?[[h+1,+m.includes(40),+m.includes(39),+m.includes(108)]]:[])
    rec.both=w.flatMap((m,h)=>m.includes(39)&&m.includes(40)?[h+1]:[])
   }
   out.push(rec)
  }
 }
 return out
}
function run(d,all){
 const data=d.flatMap(([id,w,g])=>locate(id,g,w))
 const other=all.flatMap(([id,g])=>excluded.includes(id)||'ABCE'.includes(id[0])?[]:locate(id,g))
 return {data,other}
}
console.log(JSON.stringify(training.map((d,i)=>run(d,[D1,D2][i])),null,2))

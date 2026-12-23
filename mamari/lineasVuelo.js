'use strict'
const {training,other,group}=require('./avesVuelo.js')
const {readable,editions}=require('./retornoFormula.js')
function inspect([id,w,g]){
 const get=f=>w.flatMap((m,i)=>f(m)?[i+1]:[])
 const forms=g.filter(row=>row.map(Math.abs).includes(600)).map(t=>t.join('.'))
 const codes=g.flat().map(Math.abs)
 const repeats=[]
 for(let i=0;i<g.length;i++)if(g[i].includes(600))for(let r=1;r<=2;r++){
  if(i<r||i+r>=g.length)continue
  const context=g.slice(i-r,i+r+1)
  if(context.every(a=>a.length&&a.every(v=>readable(Math.abs(v)))))repeats.push({pattern:context.map(x=>x.join('.')).join(' '),id,G:i+1})
 }
 return {id,forms,otherBirds:[...new Set(codes.filter(x=>[400,660,...other].includes(x)))],gaps:codes.filter(x=>!readable(x)).length,
 manu:get(m=>m.includes(40)),rere:get(m=>m.includes(39)),joint:get(m=>m.includes(40)&&m.includes(39)),repeats}
}
const counts=a=>({n:a.length,manu:a.filter(t=>t.manu.length).length,rere:a.filter(t=>t.rere.length).length,joint:a.filter(t=>t.joint.length).length,
 plain:a.filter(t=>t.manu.length&&!t.rere.length).map(t=>t.id),clear:a.filter(t=>t.manu.length&&!t.rere.length&&!t.gaps).map(t=>t.id)})
function run(d,i){
 const rows=d.map(inspect)
 const categories=[t=>t.forms.length,t=>t.forms.includes('600'),t=>t.forms.some(s=>s.includes('.')),t=>!t.forms.length,t=>!t.forms.length&&!t.gaps,t=>!t.forms.length&&!t.gaps&&!t.otherBirds.length]
 const summary=categories.map(f=>counts(rows.filter(f)))
 const repeats=group(rows.flatMap(t=>t.repeats),v=>v.pattern).filter(([,a])=>a.length>1)
 const controls=editions[i].filter(t=>['Bv12','Ev6'].includes(t[0])).map(inspect)
 return {summary,repeats,rows:rows.map(({repeats,...rest})=>rest),controls}
}
console.log(JSON.stringify(training.map(run)))

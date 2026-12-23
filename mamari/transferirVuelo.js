'use strict'
const {training,samples,group}=require('./avesVuelo.js')
const {readable}=require('./retornoFormula.js')
const pieces=a=>[...new Set(a.map(t=>t.id[0]))].sort()
const hit=a=>a.filter(t=>t.y).length
const mode=a=>+(hit(a)*2>a.length)
function tags(t){
 const out=new Set()
 for(const [j,g]of t.context.entries()){
  if(!g||!g.length||!g.every(v=>readable(Math.abs(v))))continue
  for(const v of g){
   if(j===1&&Math.abs(v)===600)continue
   out.add(['L','I','R'][j]+v)
   out.add('X'+v)
  }
 }
 return [...out]
}
function candidates(a){
 return [...new Set(a.flatMap(tags))].sort().map(code=>{
  const b=a.filter(t=>tags(t).includes(code)),c=a.filter(t=>!tags(t).includes(code))
  const pos=mode(b),neg=mode(c)
  return {code,present:[hit(b),b.length],absent:[hit(c),c.length],pieces:pieces(b),positive:pieces(b.filter(t=>t.y)),pos,neg,
   errors:b.filter(t=>t.y!==pos).length+c.filter(t=>t.y!==neg).length}
 })
}
function validate(a){
 const tests=Array.from('ABCE',p=>{
  const train=a.filter(t=>t.id[0]!==p),test=a.filter(t=>t.id[0]===p)
  const base=mode(train)
  const choices=candidates(train).filter(o=>o.pieces.length>=2&&o.absent[1]&&o.pos!==o.neg)
  choices.sort((s,t)=>s.errors-t.errors||t.present[1]-s.present[1])
  const best=choices[0]??null
  const decisions=test.map(t=>[t.id,t.W,t.G,t.y,base,best?(tags(t).includes(best.code)?best.pos:best.neg):base,!!best&&tags(t).includes(best.code)])
  return {p,n:test.length,base,choices:choices.length,best,uses:decisions.filter(t=>t[6]).length,
   baseErrors:decisions.filter(t=>t[3]!==base).length,errors:decisions.filter(t=>t[3]!==t[5]).length,decisions}
 })
 const all=candidates(a)
 return {n:a.length,count:all.length,across:all.filter(o=>o.pieces.length>=2),tests,
  totals:['n','uses','baseErrors','errors'].map(k=>tests.reduce((s,t)=>s+t[k],0))}
}
function run(d,r){
 const a=samples(d,r).filter(t=>['single','joined'].includes(t.kind))
 const unique=group(a,t=>t.id+'-'+t.G).filter(([,b])=>b.length===1).flatMap(([,b])=>b)
 return {r,full:validate(a),unique:validate(unique)}
}
console.log(JSON.stringify(training.map(d=>[0,1].map(r=>run(d,r)))))

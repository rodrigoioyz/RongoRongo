'use strict'
const {training,samples,group}=require('./avesVuelo.js')
const bird=t=>['joined','single'].includes(t.kind)
const tally=a=>a.reduce((z,t)=>z.map((x,i)=>x+t[i]),[0,0,0,0])
function compare(rows,contrast,y){
 const pairs=[]
 for(const [id,g] of group(rows,t=>t.id)){
  const left=g.filter(t=>contrast==='600'?bird(t):t.kind==='joined')
  const right=g.filter(t=>contrast==='600'?(!bird(t)&&t.kind!=='gap'):t.kind==='single')
  if(!left.length||!right.length)continue
  const c=[0,0,0,0]
  for(const a of left)for(const b of right)c[a[y]>b[y]?0:a[y]<b[y]?1:a[y]?2:3]++
  pairs.push({id,c})
 }
 const direction=a=>[1,-1,0].map(v=>a.filter(t=>Math.sign(t.c[0]-t.c[1])===v).length)
 return {contrast,y,total:tally(pairs.map(t=>t.c)),lines:direction(pairs),by:group(pairs,t=>t.id[0]).map(([p,a])=>[p,direction(a),tally(a.map(t=>t.c))]),pairs}
}
console.log(JSON.stringify(training.map(d=>[0,1].map(r=>['600','joined'].flatMap(k=>['y','near'].map(y=>compare(samples(d,r),k,y))))),null,2))

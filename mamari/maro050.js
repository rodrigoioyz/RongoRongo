'use strict'
const {editions}=require('./retornoFormula')
const terms={maro:76,kihikihi:123,henua:6}
function run(lines){
 const rows=[]
 for(const [id,w,g]of lines){
  if(!g.some(a=>a.map(Math.abs).includes(50)))continue
  const groups=[]
  for(const [i,group]of g.entries()){
   const a=group.map(Math.abs),x=a.includes(50),y=a.includes(3)
   if(!x&&!y)continue
   const k=Math.floor((i+.5)*w.length/g.length)
   const hits=[]
   for(const [label,t]of Object.entries(terms))for(let j=Math.max(k-1,0);j<=Math.min(k+1,w.length-1);j++){
    if(w[j].includes(t))hits.push([label,j+1])
   }
   groups.push({G:i+1,group,kind:x?(y?'both':'fifty'):'three',W:k+1,hits})
  }
  rows.push({id,groups})
 }
 function score(scope,kind,r,paired){
  let ids=[],n=0
  const counts=Object.fromEntries(Object.keys(terms).map(t=>[t,{groups:0,segments:0,shared:0}]))
  for(const {id,groups}of rows){
   if(!scope.includes(id[0]))continue
   if(paired&&!['both','three'].every(k=>groups.some(a=>a.kind===k)))continue
   const targets=groups.filter(a=>a.kind===kind)
   if(!targets.length)continue
   n+=targets.length
   ids.push(id)
   for(const [t,c]of Object.entries(counts)){
    const matches=a=>a.hits.filter(([label,j])=>label===t&&Math.abs(j-a.W)<=r).map(h=>h[1])
    c.groups+=targets.filter(a=>matches(a).length).length
    const seen=new Set(targets.flatMap(matches))
    c.segments+=seen.size
    c.shared+=[...seen].filter(j=>groups.filter(a=>matches(a).includes(j)).length>1).length
   }
  }
  return {scope,kind,r,paired,ids,n,counts}
 }
 const summary=['A','C','B','E','BE'].flatMap(s=>[false,true].flatMap(p=>['both','three','fifty'].flatMap(k=>[0,1].map(r=>score(s,k,r,p)))))
 return {summary,rows}
}
console.log(JSON.stringify(editions.map(run),null,2))

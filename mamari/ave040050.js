'use strict'
const {D1,D2,editions}=require('./retornoFormula')
const signature=a=>(a??[]).map(Math.abs).sort((x,y)=>x-y).join('.')
function collect(d,oral){
 const rows=[]
 for(const row of d){
  const [id]=row
  if(!oral&&'ABCE'.includes(id[0]))continue
  const w=oral?row[1]:null,g=oral?row[2]:row[1]
  for(const [i,a]of g.entries()){
   const v=a.map(Math.abs)
   if(!v.includes(4)||!v.some(x=>x===400||x===600))continue
   const cont=signature(g[i+1])==='3.40'&&signature(g[i+2])==='3.50'
   const entry={id,G:i+1,groups:g.slice(i,i+3),cont,exact:v.length===2}
   if(w){
    const k=Math.floor((i+.5)*w.length/g.length)
    entry.center=k+1
    entry.near=w.flatMap((t,j)=>t.includes(40)&&Math.abs(j-k)<=1?[{W:j+1,offset:j-k,flight:t.includes(39),segment:t}]:[])
   }
   rows.push(entry)
  }
 }
 return rows
}
const result=[D1,D2].map((d,i)=>{
 const graphic=collect(d,false),voice=collect(editions[i],true)
 const summaries=[true,false].flatMap(cont=>[0,1].map(r=>{
  const candidates=voice.filter(t=>t.cont===cont&&t.exact)
  const found=candidates.map(t=>t.near.filter(u=>Math.abs(u.offset)<=r))
  return {cont,r,n:candidates.length,unique:found.filter(a=>a.length===1).length,ambiguous:found.filter(a=>a.length>1).length,
   flight:found.filter(a=>a.length===1&&a[0].flight).length}
 }))
 return {graphic,voice,summaries}
})
console.log(JSON.stringify(result,null,2))

'use strict'
const {D1,D2,editions}=require('./retornoFormula')
const key=g=>g?.map(Math.abs).join('.')??''
function cross(d,oral){
 const cells=[]
 for(const bird of ['4.600','4.400'])for(const order of ['3.40','40.3']){
  const cases=[]
  for(const row of d){
   const [id]=row
   if(!oral&&'ABCE'.includes(id[0]))continue
   const g=oral?row[2]:row[1]
   for(let i=0;i+1<g.length;i++){
    if(key(g[i])!==bird||key(g[i+1])!==order)continue
    cases.push({id,G:i+1,next:g[i+2]??null,ending:key(g[i+2])==='3.50'})
   }
  }
  cells.push({bird,order,cases})
 }
 return cells
}
const out=[D1,D2].map((d,e)=>({outside:cross(d,false),withVoice:cross(editions[e],true)}))
console.log(JSON.stringify(out,null,2))

'use strict'
const {D1,D2,editions}=require('./retornoFormula')
function scan(d,oral){
 const rows=[]
 for(const row of d){
  const [id]=row
  if(!oral&&'ABCE'.includes(id[0]))continue
  const w=oral?row[1]:null,g=oral?row[2]:row[1]
  const strings=g.map(t=>t.map(Math.abs).join('.'))
  for(let i=0;i<strings.length-1;i++){
   if(!['3.40','40.3'].includes(strings[i])||!['3.50','50.3'].includes(strings[i+1]))continue
   const pair={id,G:i+1,order:strings.slice(i,i+2),next:g[i+2]??null}
   if(w){
    const k=Math.floor((i+.5)*w.length/g.length)
    pair.projected=k+1
    pair.matches=w.flatMap((t,j)=>t.includes(40)&&Math.abs(k-j)<=1?
     [{W:j+1,indices:t,following:[w[j+1]??null,w[j+2]??null]}]:[])
   }
   rows.push(pair)
  }
 }
 return rows
}
const out=[D1,D2].map((d,i)=>({withoutVoice:scan(d,false),withVoice:scan(editions[i],true)}))
console.log(JSON.stringify(out,null,2))

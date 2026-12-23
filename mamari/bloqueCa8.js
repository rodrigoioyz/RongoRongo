'use strict'
const {editions}=require('./retornoFormula')
const run=(a,i,step,test)=>{
 let n=0
 while(i+step*n>=0&&i+step*n<a.length&&test(a[i+step*n]))n++
 return n
}
const result=editions.map(d=>{
 const [id,w,g]=d.find(t=>t[0]==='Ca8')
 const cases=[]
 for(const [i,t]of g.entries()){
  if(t.map(Math.abs).join('.')!=='3.40')continue
  const before=run(g,i-1,-1,a=>a.length===1&&Math.abs(a[0])===40)
  const template=[...Array(before).fill(77),123,77]
  const candidates=w.flatMap((a,j)=>{
   if(!a.includes(123))return []
   const left=run(w,j-1,-1,b=>b.includes(77)),right=run(w,j+1,1,b=>b.includes(77))
   const local=template.every((v,k)=>w[j-before+k]?.includes(v))
   return [{W:j+1,left,right,local,observed:w.slice(Math.max(0,j-left),j+right+1)}]
  })
  cases.push({id,G:i+1,before,template,candidates})
 }
 return cases
})
console.log(JSON.stringify(result,null,2))

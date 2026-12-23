'use strict'
const {training}=require('./avesVuelo.js')
const {gloss}=require('./lexicoFormula.js')
const {weights}=require('./retornoFormula.js')
const matches=(d,oral,mask,end=6)=>{
 const out=[]
 for(const [id,w,g] of d){
  const stream=oral?w:g, keys=oral?[194,44,48]:[7,431,522],steps=[0,2,end]
  for(let j=0;j+end<stream.length;j++){
   if(keys.every((key,i)=>mask[i]==='0'||stream[j+steps[i]].includes(key)))out.push([id,j+1])
  }
 }
 return out
}
function run(d){
 const other=d.filter(t=>t[0]!=='Aa8')
 const model=weights(other)
 const ranks=[[7,194],[431,44],[522,48],[11,87],[63,87],[734,87],[737,87],[11,39],[734,39],[737,39]].map(([sign,word])=>{
  const m=model.get(sign)
  const list=[...(m?.map??[])].map(([k,s])=>({k,term:k===39?'rere':gloss(k),score:+s.toFixed(6)})).sort((a,b)=>b.score-a.score||a.k-b.k)
  const z=list.findIndex(t=>t.k===word)
  const lines=other.filter(([,w,g])=>g.some(a=>a.includes(sign)))
  const near=lines.flatMap(([id,w,g])=>g.flatMap((a,i)=>{
   if(!a.includes(sign))return []
   const k=Math.floor((i+.5)*w.length/g.length)
   return w.slice(Math.max(k-1,0),k+2).some(m=>m.includes(word))?[[id,i+1]]:[]
  }))
  return {sign,word,n:m?.count??0,rank:z<0?null:z+1,choice:list[z]??null,top:list.slice(0,3),near}
 })
 const frames=['111','110','101','011'].map(mask=>({mask,graphic:matches(d,false,mask),voice:matches(d,true,mask)}))
 const [,w,g]=d.find(t=>t[0]==='Aa8')
 const diagnostic=[4,5,6,7,8].map(end=>({end,graphic:matches(d,false,'111',end),voice:matches(d,true,'111',end)}))
 const G=g.findIndex(a=>a.join('.')==='10.7.734')+1,W=w.findIndex(a=>a.includes(194)&&a.length===3&&a[0]===5&&a[1]===3)+1
 return {frames,ranks,diagnostic,G,W,local:{graphic:g.slice(G-2,G+5),oral:w.slice(W-3,W+6)}}
}
console.log(JSON.stringify(training.map(run),null,2))

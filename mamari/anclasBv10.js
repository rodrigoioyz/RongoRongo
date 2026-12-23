'use strict'
const {training}=require('./avesVuelo.js')
const {gloss}=require('./lexicoFormula.js')
function rank(lines,sign,target,r){
 const values=new Map([...new Set(lines.flatMap(t=>t[1].flat()))].map(k=>[k,{word:k,label:k===228?'inoino':gloss(k),h:0,e:0}]))
 let n=0
 for(const [,w,g] of lines)for(const [i,row]of g.entries()){
  if(!row.map(Math.abs).includes(sign))continue
  n++
  const j=Math.floor((i+.5)*w.length/g.length)
  const lo=Math.max(0,j-r),hi=Math.min(w.length,j+r+1)
  for(const v of new Set(w.slice(lo,hi).flat()))values.get(v).h++
  for(let k=0;k<w.length;k++){
   const window=Array.from({length:hi-lo},(_,u)=>w[(k+u)%w.length]).flat()
   for(const v of new Set(window))values.get(v).e+=1/w.length
  }
 }
 const sorted=[...values.values()].map(t=>({...t,e:+t.e.toFixed(6),score:+(t.h-t.e).toFixed(6)})).sort((a,b)=>b.score-a.score||a.word-b.word)
 const index=sorted.findIndex(t=>t.word===target)
 return {sign,r,n,rank:index===-1?null:index+1,target:sorted[index]??null,top:sorted.slice(0,3)}
}
const oral=[228,176,228,176,176,228]
const codes=[2,22,2,22,22,2]
function matches(lines,isVoice,k){
 const out=[]
 for(const [id,w,g]of lines){
  const a=isVoice?w:g,pattern=(isVoice?oral:codes).slice(0,k)
  for(let i=0;i+k<=a.length;i++){
   if(pattern.every((v,j)=>a[i+j].includes(v)&&(isVoice||v!==2||a[i+j].length===1)))out.push([id,i+1])
  }
 }
 return out
}
function run(d){
 const other=d.filter(t=>!['Bv4','Bv10','Ab3'].includes(t[0]))
 const [,w,g]=d.find(t=>t[0]==='Bv10')
 const frames=[3,6].map(k=>({k,graphic:matches(d,false,k),voice:matches(d,true,k)}))
 const inspect=frames[0].voice.filter(t=>t[0]==='Bv10').map(([,j])=>({W:j+1,manu:w[j].includes(40),rere:w[j].includes(39)}))
 return {ranks:[0,1].flatMap(r=>[rank(other,22,176,r),rank(other,2,228,r)]),frames,inspect,
  control:g.flatMap((t,i)=>t.length===1&&t[0]===2&&g[i+2]?.join('.')==='2'?[[i+1,g[i+1]]]:[])}
}
console.log(JSON.stringify(training.map(run),null,2))

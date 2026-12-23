'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function test(lines){
 const [,w,g]=lines.find(([id])=>id==='Aa8')
 const j=22
 assert.equal(g[j].join(),'4')
 const rows=[]
 for(const segment of [27,28,30,31]){
  const key=w[segment-1].join()
  const candidates=[28,29].map(assignment=>({assignment,a:g[j+segment-assignment]}))
  const matches=[]
  for(const [id,words,groups] of lines)if(id!=='Aa8'){
   for(const [i,term]of words.entries())if(term.join()===key){
    const mid=Math.floor((i+.5)*groups.length/words.length)
    const local=groups.slice(Math.max(0,mid-1),mid+2)
    matches.push({id,segment:i+1,mid:mid+1,local,
     consistent:candidates.filter(o=>local.some(b=>b.join()===o.a.join())).map(o=>o.assignment)})
   }
  }
  for(const c of candidates){
   c.external=lines.filter(([id,x,y])=>id!=='Aa8'&&y.some(b=>b.join()===c.a.join())).map(([id])=>id)
  }
  rows.push({segment,key,candidates,matches})
 }
 // Sensibilidad exploratoria. La frecuencia de 004 supera la de 045 y 046.
 const rotation=[]
 for(const area of ['ABCE','BCE'])for(const token of [4,g[j-1][0]]){
  let dist=[1],hits=0,n=0
  for(const [id,words,groups]of lines){
   if(id==='Aa8'||!area.includes(id[0]))continue
   const centers=words.flatMap((s,i)=>s.join()===w[27].join()?[Math.floor((i+.5)*groups.length/words.length)]:[])
   if(!centers.length)continue
   const found=k=>centers.filter(c=>[-1,0,1].some(d=>c+d>=0&&c+d<groups.length&&groups[(c+d+k)%groups.length].join()===String(token))).length
   hits+=found(0)
   n+=centers.length
   const f=Array(centers.length+1).fill(0)
   for(let i=0;i<groups.length;i++)f[found(i)]++
   const z=Array(dist.length+centers.length).fill(0)
   dist.forEach((a,i)=>f.forEach((b,j)=>z[i+j]+=a*b/groups.length))
   dist=z
  }
  rotation.push({area,token,hits,n,expected:dist.reduce((s,x,i)=>s+x*i,0),p:Math.min(1,dist.slice(hits).reduce((a,b)=>a+b,0))})
 }
 return {rows,rotation}
}
console.log(JSON.stringify(editions.map(test),null,2))

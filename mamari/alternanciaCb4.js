'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function classify(v){
 if(!v.every(readable)||![7,8].includes(v.length))return null
 const [a,b]=v,c=v.length===7?v[6]:v[2]
 if(new Set([a,b,c]).size!==3)return null
 if(v.join()===[a,b,a,b,a,b,c].join())return 'final'
 if(v.join()===[a,b,c,a,b,c,a,b].join())return 'intervalos'
 return null
}
function graphics(lines){
 const counts={},details=[],other64=[]
 for(const [id,g]of lines){
  const prior=new Map(),v=flatten(g).map(p=>p.v)
  for(let i=0;i+8<=v.length;i++){
   const z=v.slice(i,i+8)
   if(id!=='Cb4'&&z[2]===64&&classify(z)==='intervalos')other64.push({id,i:i+1,z})
  }
  for(const [j,row] of g.entries()){
   const a=row.map(Math.abs)
   if(a.length!==2||!a.every(readable))continue
   const key=a.join('.'),last=prior.get(key)
   prior.set(key,j)
   if(last===undefined)continue
   const z=g.slice(last+1,j).flat().map(Math.abs),type=classify(z)
   const k=(id==='Cb4'?'Cb4':id.startsWith('C')?'C':'ext')+(key==='380.1'?'_380':'_others')
   const c=counts[k]??={n:0,unclear:0,final:0,intervalos:0}
   c.n++
   if(!z.every(readable))c.unclear++
   if(type)c[type]++
   if(type||id==='Cb4'&&key==='380.1')details.push({id,key,left:last+1,right:j+1,z,type})
  }
 }
 return {counts,details,other64}
}
function triples(w){
 const hits=[]
 for(let i=0;i+6<=w.length;i++){
  const a=w.slice(i,i+3),b=w.slice(i+3,i+6)
  const common=t=>[...new Set(t[0].filter(x=>t.every(s=>s.includes(x))))]
  const exact=t=>t.every(x=>x.join()===t[0].join())
  if(common(a).length&&common(b).length)hits.push({start:i+1,first:common(a),second:common(b),exact:exact(a)&&exact(b)})
 }
 return hits
}
function voice(lines){
 const [,w,g]=lines.find(l=>l[0]==='Cb4')
 const marks=g.flatMap((a,i)=>a.join()==='380,1'?[i+1]:[])
 const kiore=w.flatMap((s,i)=>s.includes(635)&&(s.includes(6)||w[i+1]?.includes(6))?[i+1]:[])
 const candidate=w.slice(kiore[2],kiore[3]-1)
 assert.equal(candidate.length,5)
 const xyx=[]
 for(let i=0;i+5<=w.length;i++){
  const t=w.slice(i,i+5)
  if(t[1].join()===t[3].join()&&[0,2,4].every(k=>t[k].includes(40)))xyx.push(i+1)
 }
 return {marks,kiore,candidate,xyx,triples:triples(w),withoutDeleted:triples(w.filter((_,i)=>i!==13))}
}
console.log(JSON.stringify({graphs:[D1,D2].map(graphics),voices:editions.map(voice)},null,2))

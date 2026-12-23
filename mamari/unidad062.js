'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
function scan(lines){
 const counts={},occurrences=[],other407=[],testB={izquierda:[],derecha:[],ambos:[]}
 for(const [id,g] of lines){
  const a=flatten(g),v=a.map(p=>p.v)
  function add(type,i,trigger,next){
   const result=!next?'borde':!next.every(readable)?'incierto':next.join('.')==='1'?'acierto':'otro'
   const row=counts[type]??={acierto:0,otro:0,incierto:0,borde:0}
   row[result]++
   if(trigger[0]===62)occurrences.push({type,id,i:i+1,g:a[i].g,prev:v[i-1]??null,next,result})
  }
  for(const [i,p] of a.entries()){
   if(id[0]!=='B'){
    const left=v.slice(Math.max(0,i-2),i).join()==='6,74',right=v.slice(i+1,i+4).join()==='66,22,66'
    const hit={id,i:i+1,g:p.g,value:p.v,known:readable(p.v)}
    if(left)testB.izquierda.push(hit)
    if(right)testB.derecha.push(hit)
    if(left&&right)testB.ambos.push(hit)
   }
   if(family(id)==='HPQ')continue
   if(p.v===407)other407.push({id,g:p.g,context:g.slice(Math.max(0,p.g-3),p.g+2)})
   if(!readable(p.v)||v[i+1]!==6)continue
   const tag=p.v===62?'62':'otros'
   add('plano_'+tag,i,v.slice(i,i+2),i+2<v.length?[v[i+2]]:null)
   if(p.start&&g[p.g-1].length===2)add('grupo_'+tag,i,v.slice(i,i+2),g[p.g]?.map(Math.abs)??null)
  }
  if(id[0]!=='B'&&v.slice(-2).join()==='6,74')testB.izquierda.push({id,borde:true})
  if(id[0]!=='B'&&v.slice(0,3).join()==='66,22,66')testB.derecha.push({id,borde:true})
 }
 return {counts,occurrences,other407,testB}
}
console.log(JSON.stringify([D1,D2].map(scan),null,2))

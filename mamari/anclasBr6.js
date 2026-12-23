'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(src.match(/const dic=(\{[^\n]+\})/)[1])
const lex=JSON.parse(src.match(/const lex=(\[[^\]]+\])/)[1])
function test(lines){
 const [,w,g]=lines.find(t=>t[0]==='Br6')
 const anchors=g.flatMap((a,j)=>a.map(Math.abs).includes(63)?[j+1]:[])
 const speech=w.flatMap((a,j)=>a.includes(87)?[j+1]:[])
 assert.equal(dic[87],'toki')
 const start=anchors[1],end=anchors[4]
 const interior=g.slice(start-1,end)
 assert.deepEqual(interior.filter((_,i)=>i%2===0),[[63],[63],[63],[63]])
 function align(i){
  const marks=speech.slice(i,i+4)
  if(marks.length!==4||marks.some((v,k)=>v!==marks[0]+k*2))return null
  let left=0,right=0
  const offset=marks[0]-start
  while(anchors.includes(start-2*(left+1))&&speech.includes(start-2*(left+1)+offset))left++
  while(anchors.includes(end+2*(right+1))&&speech.includes(end+2*(right+1)+offset))right++
  const rows=interior.map((a,j)=>({g:start+j,a,segment:marks[0]+j,words:w[marks[0]+j-1]}))
  return {first:i+1,marks,offset,left,right,rows}
 }
 const candidates=speech.map((_,i)=>align(i)).filter(Boolean)
 return {anchors,speech,primary:align(1),candidates}
}
console.log(JSON.stringify(editions.map(test),null,2))

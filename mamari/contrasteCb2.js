'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const readable=v=>v>0&&v!==999
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
const oral=fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
const [,editions]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(oral.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function find(lines){
 const hits=[]
 for(const [id,g]of lines){
  const a=flatten(g)
  for(let j=0;j<a.length;j++){
   const p=a[j]
   if(p.v!==64||g[p.g-1].length!==1)continue
   const left=a[j-1]?.v===5?j-2:j-1
   if(a[left]?.v!==660||a[j+1]?.v!==660)continue
   hits.push({id,g:p.g,left005:j-left===2,right005:a[j+2]?.v===5,
    groups:g.slice(a[left].g-1,a[j+1].g+(a[j+2]?.v===5&&a[j+2].start?1:0))})
  }
 }
 return hits
}
function anchored(lines,id,prior,units){
 const [,w,g]=lines.find(x=>x[0]===id)
 const starts=w.flatMap((s,i)=>s.includes(635)&&(s.includes(6)||w[i+1]?.includes(6))?[i]:[])
 const a=starts[prior-1],offset=a+(w[a].includes(6)?1:2)
 const bounds=g.flatMap((s,i)=>s.join()==='380,1'?[i]:[])
 const observed=g.slice(bounds[prior-1]+1,bounds[prior]).flat()
 assert.deepEqual(observed,units.flat())
 const rows=units.map((unit,i)=>({unit,position:offset+i+1,words:w[offset+i]}))
 const gaps=rows.filter(x=>x.unit.join()==='64').slice(-2)
 // R035 y Fórmula 380. En Cb2 hay un cierre alternativo, ku kikiu / i te henua.
 const alternate=id==='Cb2'?w.findIndex((s,i)=>s.includes(241)&&w[i+1]?.includes(6)):undefined
 if(id==='Cb2')assert.equal(alternate,27)
 const right=starts[prior]??alternate
 const birds=rows.filter(x=>x.unit[0]===660)
 return {id,prior,rows,gapsIdentical:gaps[0].words.join()===gaps[1].words.join(),
  birdsWithManu:birds.filter(x=>x.words.includes(40)).length,
  totalBirds:birds.length,remaining:right-offset-units.length,
  rightAnchor:right+1,anchorType:starts[prior]===undefined?'kikiu':'kiore'}
}
function oralTest(lines){
 const b=[[64],[660],[64],[660]]
 return {hits:find(lines.map(([id,w,g])=>[id,g])),
  options:[[[600,64,400]],[[600,64],[400]],[[600],[64],[400]]].map(prefix=>anchored(lines,'Cb2',2,[...prefix,...b])),
  control:anchored(lines,'Cb4',3,[[660,5],[64],[660,5],[64],[660,5]])}
}
console.log(JSON.stringify({all:[D1,D2].map(find),speech:editions.map(oralTest)},null,2))

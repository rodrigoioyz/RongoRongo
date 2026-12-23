// R064. No sustituir lagunas por coincidencias.
'use strict'
const fs=require('node:fs'), path=require('node:path')
const source=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(source.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const prediction=[62,209,65,74]
function context(f,i,length){
  const sites=[i-2,i-1,i+length,i+length+1]
  const frame=sites.map(j=>f[j]?.c??null)
  const hits=frame.filter((x,j)=>x===prediction[j]).length
  return {frame,hits,pass:hits===4}
}
const out=M.map((lines,index)=>{
  const rows=[],controls=[]
  for(const [id,g] of lines){
    const f=g.flatMap((g,j)=>g.map(c=>({c,group:j+1})))
    for(const [i,x] of f.entries()){
      const next=f[i+1]
      if(x.c===592){
        const len=[77,78,79].includes(next?.c)?2:1
        rows.push({id,group:x.group,signs:g[x.group-1],next:next??null,
          ...context(f,i,len),window:g.slice(Math.max(0,x.group-5),x.group+4)})
      }
      if(next&&context(f,i,2).pass)controls.push({id,x,next})
    }
  }
  const h=rows.find(r=>r.id===(index?'Ha2':'Hr2')&&r.signs.includes(79))
  const q=rows.find(r=>r.id===(index?'Qa2':'Qr2')&&r.signs.includes(78))
  return {edition:index+1,prediction,pass:h.pass&&q.pass,rows,controls}
})
console.log(JSON.stringify(out,null,2))

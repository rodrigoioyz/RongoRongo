// R057. Los extremos de línea se representan con null y las lagunas con 0.
'use strict'
const fs=require('node:fs'), path=require('node:path')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function scan(lines,k){
  const items=[], alternatives=[]
  for(const [id,g] of lines){
    const f=g.flatMap((group,j)=>group.map((code,i)=>({code,j,i})))
    const desc=x=>x?[x.code,x.j+1]:null
    f.forEach((x,p)=>{
      const l=f[p-1],r=f[p+1],z=f[p+2]
      if(x.code===78)items.push({id,group:x.j+1,index:x.i+1,signs:g[x.j],left:desc(l),right:desc(r)})
      if(x.code===8){
        if(r?.code===711)alternatives.push([id,desc(x),desc(r)])
        if(z?.code===711&&r.code!==78)alternatives.push([id,desc(x),desc(r),desc(z)])
      }
    })
  }
  const summary=Object.fromEntries(['Ca6–8','resto'].map(part=>{
    const rows=items.filter(t=>/^Ca[678]$/.test(t.id)===(part==='Ca6–8'))
    const n=fn=>rows.filter(fn).length
    return [part,{count:rows.length,lines:new Set(rows.map(t=>t.id)).size,groups:new Set(rows.map(t=>t.id+'-'+t.group)).size,
      alone:n(t=>t.signs.length===1),left008:n(t=>t.left?.[0]===8),right711:n(t=>t.right?.[0]===711),
      both:n(t=>t.left?.[0]===8&&t.right?.[0]===711),joinedBoth:n(t=>t.signs.join('.')==='8.78.711'),
      legibleNeither:n(t=>t.left?.[0]>0&&t.right?.[0]>0&&t.left[0]!==8&&t.right[0]!==711)}]
  }))
  return {edition:k+1,lines:lines.length,summary,alternatives,items}
}
console.log(JSON.stringify(M.map(scan),null,2))

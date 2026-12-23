// R048. Node.js 18+. No ejecuta los experimentos anteriores. Solo lee su matriz comprimida.
'use strict'
const fs = require('node:fs')
const {inflateSync} = require('node:zlib')
const assert = require('node:assert/strict')
const {join} = require('node:path')
const source = fs.readFileSync(join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M,O] = JSON.parse(inflateSync(Buffer.from(source.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const B = new Set(['Ca6','Ca7','Ca8'])
// Índices orales de esta matriz. Ver Ca6 W19–20 y Ca8 W14–16.
const ahi=91, rima=70, ika=169, manu=40
const motif=[670,8,78,711]
const eq=(a,b)=>a.length===b.length && b.every((e,i)=>a[i]===e)
function graphic(G) {
  const a=G.flatMap((g,i)=>g.map(x=>({x,i})))
  return a.flatMap((t,p)=>{
    if(!motif.every((x,j)=>a[p+j]?.x===x))return []
    const f=a[p+1].i, l=a[p+3].i
    return [{desde:t.i+1,hasta:l+1,unido:f===l && eq(G[f],motif.slice(1))}]
  })
}
function oral(W,strict=true) {
  return W.flatMap((w,i)=>{
    const x=w.indexOf(ahi)
    if(x<0 || (strict && w.indexOf(rima,x+1)<0) || !W[i+1]?.includes(ika))return []
    return [[i+1,i+2]]
  })
}
function intervalos(G,W,g,w){
  if(g.length!==3 || w.length!==3)return null
  return [0,1].map(i=>({
    grupos:[g[i].hasta+1,g[i+1].desde-1],hay600:G.slice(g[i].hasta,g[i+1].desde-1).flat().includes(600),
    segmentos:[w[i][1]+1,w[i+1][0]-1],hayManu:W.slice(w[i][1],w[i+1][0]-1).flat().includes(manu)
  }))
}
function run(k){
 const m=M[k], o=O[k]
 assert.equal(o.length,83)
 const line=(rows,id)=>rows.find(r=>r[0]===id)
 const [,W,G]=line(o,'Ca7')
 assert.deepEqual(G,line(m,'Ca7')[1])
 assert.deepEqual(line(o,'Ca6')[1].slice(18,20),[[16,0,3,ahi,2,3,rima,669],[3,ika]])
 assert.deepEqual(line(o,'Ca8')[1].slice(13,16),[[3,ahi,0,2,3,rima,670],[3,ika],[manu,39]])
 const g=graphic(G), f=oral(W), alt=oral(W,false)
 const outside=o.filter(([id])=>!B.has(id))
 // R052. D2 usa a/b para las caras B y E. La matriz con voz usa r/v.
 const paired=new Set(o.map(([id,,g])=>{
   const key=k?id.replace('r','a').replace('v','b'):id
   const z=line(m,key)[1]
   assert.deepEqual(g,id.startsWith('Ev')?[...z].reverse():z)
   return key
 }))
 assert.equal(paired.size,83)
 const extra=m.filter(([id])=>!paired.has(id))
 const covered=outside.map(([id,w,z])=>({id,g:graphic(z),f:oral(w),alt:oral(w,false)}))
 const fused=g.filter(x=>x.unido).length
 return {
   edicion:k?'D2':'D1', grupos:G.length,componentes:G.flat().length,segmentos:W.length,
   tramos:g,estribillos:f,porComponentes:g.length,porUnion:fused,
   errorComponentes:Math.abs(g.length-f.length),errorUnion:Math.abs(fused-f.length),
   intervalos:intervalos(G,W,g,f),
   control:{lineasConVoz:outside.length,positivos:covered.filter(x=>x.g.length||x.f.length).map(({id,g,f})=>({id,g,f})),
    otrasLineas:extra.length,otrosTramos:extra.flatMap(([id,z])=>graphic(z).map(t=>({id,...t})))},
   exploracionSinRima:{estribillos:alt,intervalos:intervalos(G,W,g,alt),
     otrasLineasConVoz:covered.filter(x=>x.alt.length).map(x=>[x.id,x.alt])},
   posicionesOrales:W.flatMap((w,i)=>w.flatMap(t=>[ahi,rima,ika,manu].includes(t)?[[i+1,({91:'ahi',70:'rima',169:'ika',40:'manu'})[t]]]:[]))
 }
}
console.log(JSON.stringify([run(0),run(1)],null,2))

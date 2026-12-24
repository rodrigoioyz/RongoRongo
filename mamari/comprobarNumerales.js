'use strict'
// Comprobación por enumeración de todas las asignaciones, sin programación dinámica.
const {leer}=require('./baseMamari.js')
const assert=require('node:assert/strict')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(
 leer('../experimentos/Viento_lluvia.js').match(/[\w+/=]{500,}/)[0],'base64')))
const res=require('./numerales.json')
let n=0
for(let [d,a] of O.entries())for(let [j,[l,w,g]] of a.entries()){
 const G=[],W=[]
 for(let i=0;i<g.length;i++){
  let eq=k=>g[k]&&String(g[i])===String(g[k])
  if(eq(i-1)||!eq(i+1)||eq(i+2)&&eq(i+3)||g[i].includes(0))continue
  let r=eq(i+2)?3:2
  G.push([Math.floor((i+r/2)/g.length*w.length+1e-10),r])
 }
 for(let i=0;i<w.length;i++) for(let x of w[i])if(x===345||x===348)W.push([i,x===345?2:3])
 let hist=[]
 for(let k=0;k<w.length;k++){
   const v=W.map(([i,r])=>[(i+k)%w.length,r]).sort((a,b)=>a[0]-b[0])
   function rec(i,last){
     if(i===v.length)return 0
     let best=rec(i+1,last)
     for(let b=last+1;b<G.length;b++)if(v[i][1]===G[b][1]&&Math.abs(v[i][0]-G[b][0])<=2)best=Math.max(best,1+rec(i+1,b))
     return best
   }
   let b=rec(0,-1)
   if(k===0)assert.equal(b,res[d].detalle[j].pares.length,l)
   hist[b]=(hist[b]||0)+1;n++
 }
 assert.deepEqual(Array.from(hist,x=>x||0),res[d].detalle[j].distribucion,l)
}
assert.equal(n,8448)
if(require.main===module)console.log('Giros cotejados por enumeración',n)
module.exports=n

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const K=[710,711,700],leg=x=>Number.isInteger(x)&&x>0&&x!==999
function medir(m){
 const lineas=m.map(([id,g])=>({id,g,v:g.flatMap(a=>a.length?a:[0])}))
 const pos=K.map(()=>[])
 for(const [l,{id,g}] of lineas.entries()){
  let u=0
  for(const [i,a] of g.entries()){
   for(const [j,x] of a.entries())if(K.includes(x)){
    pos[K.indexOf(x)].push({l,id,G:i+1,k:j+1,u:u+j,a})
   }
   u+=Math.max(1,a.length)
  }
 }
 function comparar(t,w){
  const pares=[],bases=[]
  for(const x of pos[t])for(const y of pos[w]){
   const A=lineas[x.l],B=lineas[y.l]
   const obj=x.id[0]!==y.id[0],local=x.l===y.l
   const ids=[[x.id,x.G,x.k],[y.id,y.G,y.k]]
   const base=z=>z.a.map((q,j)=>j===z.k-1?'*':q).join('.')
   const misma=x.a.every(leg)&&y.a.every(leg)&&base(x)===base(y)
   if(misma&&x.a.length>1)bases.push({ids,base:base(x),obj})
   function flanco(d){
    let n=0
    for(;;){
     const a=A.v[x.u+d*(n+1)],b=B.v[y.u+d*(n+1)]
     if(!leg(a)||a!==b)break
     n++
    }
    return n
   }
   const izq=flanco(-1),der=flanco(1)
   if(!izq||!der||local&&Math.abs(x.u-y.u)<3)continue
   const vecino=d=>{
    const a=A.g[x.G-1+d],b=B.g[y.G-1+d]
    return !!(a?.length&&a.every(leg)&&b&&a.join('.')===b.join('.'))
   }
   const estricto=misma&&vecino(-1)&&vecino(1)&&(!local||Math.abs(x.G-y.G)>2)
   pares.push({ids,obj,izq,der,antes:A.v.slice(x.u-izq,x.u),despues:A.v.slice(x.u+1,x.u+der+1),misma,estricto})
  }
  return {signos:[K[t],K[w]],bases,pares}
 }
 return {n:pos.map(a=>a.length),objetos:pos.map(a=>[...new Set(a.map(t=>t.id[0]))]),comparaciones:[comparar(0,1),comparar(0,2),comparar(1,2)]}
}
salida('paresIka',{hash,K,datos:M.map(medir)})

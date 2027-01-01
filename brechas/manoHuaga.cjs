'use strict'
// B969. Retirar Br9 y Bv3 para valorar el vecino de la figura que cambia.
const {tabla,assert}=require('./base.cjs'),{datos,emparejar}=require('./cierresIhe.cjs'),{ed}=require('./tercera003.cjs'),{glosa}=require('./tupu.cjs')
const S=[],L=[]
for(const c of ed)for(const {id,y,g}of datos(c)){
 const W=y.map(glosa)
 const voces=W.flatMap((w,i)=>/\b(huaaga|huaga)\b/.test(w)?[(i+1)+'='+w]:[])
 const manos=g.filter(t=>t.xs.includes(74)&&t.xs.includes(6)).map(t=>t.ref+'='+t.raw+'@'+t.W)
 if(voces.length||manos.length)L.push({c,id,voces:voces.join('|')||'-',manos:manos.join('|')||'-'})
}
const clases={par:t=>t.xs.join('.')==='6.74',junto:t=>t.xs.includes(6)&&t.xs.includes(74),solo74:t=>t.xs.includes(74)&&!t.xs.includes(6),solo6:t=>t.xs.includes(6)&&!t.xs.includes(74)}
const objetivos={huaga:v=>/\bhuaga\b/.test(v),larga:v=>/\bhua+ga\b/.test(v),formula:v=>v==='ki te huaga',hua:v=>/\bhua\b/.test(v),rima:v=>/\brima\b/.test(v),ki:v=>v.startsWith('ki te ')}
for(const c of ed){
 const data=datos(c).map(({id,y,g})=>({id,g,Y:y.map(glosa)}))
 for(const [tipo,test]of Object.entries(clases))for(const [voz,f]of Object.entries(objetivos))for(const zona of ['sinPar','sinB','sinParNiBv2','todo'])for(const margen of [2,0,1,3]){
  let totalG=0,totalW=0,obs=0,nl=0,hist=[1],lineas=[]
  for(const {id,g,Y}of data){
   if(zona!=='todo'&&['Br9','Bv3'].includes(id)||zona==='sinB'&&id[0]==='B'||zona==='sinParNiBv2'&&id==='Bv2')continue
   const G=g.filter(test).map(t=>t.W),W=Y.flatMap((v,i)=>f(v)?[i+1]:[]),n=Y.length
   totalG+=G.length;totalW+=W.length
   if(!G.length||!W.length)continue
   nl++
   let d=Array(Math.min(G.length,W.length)+1).fill(0)
   for(let s=0;s<n;s++){
    const k=emparejar(G,W.map(x=>1+(x-1+s)%n).sort((a,b)=>a-b),margen)
    if(!s){obs+=k;if(k)lineas.push(id+'='+k)}
    d[k]++
   }
   const H=Array(hist.length+d.length-1).fill(0)
   hist.forEach((p,i)=>d.forEach((v,j)=>H[i+j]+=p*v/n));hist=H
  }
  assert(Math.abs(hist.reduce((a,b)=>a+b,0)-1)<1e-6)
  S.push({c,tipo,voz,zona,margen,totalG,totalW,nl,obs,esp:+hist.reduce((s,v,i)=>s+v*i,0).toFixed(4),cola:+hist.slice(obs).reduce((a,b)=>a+b,0).toPrecision(6),lineas:lineas.join('|')||'-'})
 }
}
tabla('manoHuaga',S);tabla('lugaresHuaga',L)

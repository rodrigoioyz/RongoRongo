'use strict'
const {leer,salida}=require('./base.js'),assert=require('node:assert/strict')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const lineas=Object.entries(T).map(([id,l])=>({id,g:l.replace(/\*$/,'').split('-').map(x=>x.replace(/^0+(?=\d)/,''))}))
function series(x,y){
 const r=[]
 for(const a of lineas)for(const b of lineas){
  if(a.id[0]===b.id[0])continue
  for(let i=0;i<a.g.length;i++){
   if(a.g[i]!==x)continue
   for(let j=0;j<b.g.length;j++){
    if(b.g[j]!==y)continue
    function eje(u,v){return a.g[u]===x&&b.g[v]===y}
    function coincide(u,v){
     const p=a.g[u],q=b.g[v]
     return /^[1-9]\d*[A-Za-z]*$/.test(p)&&/^[1-9]\d*[A-Za-z]*$/.test(q)
       &&parseInt(p)!==999&&parseInt(p)===parseInt(q)
    }
    if(eje(i-2,j-2)&&coincide(i-1,j-1))continue
    let k=1
    while(eje(i+2*k,j+2*k)&&coincide(i+2*k-1,j+2*k-1))k++
    if(k<2)continue
    const u=a.g.slice(i,i+2*k-1),v=b.g.slice(j,j+2*k-1)
    r.push({a:a.id,i:i+1,b:b.id,j:j+1,k,u,v,iguales:u.filter((t,z)=>z%2&&t===v[z]).length})
   }
  }
 }
 return r
}
const datos=['700f','711','710'].map(y=>({y,series:series('710f',y)}))
const despues=[['Qv1',32,35],['Hr10',48,48],['Hr11',1,3]].map(([id,i,j])=>[id,i,lineas.find(a=>a.id===id).g.slice(i-1,j)])
assert.ok(datos[0].series.some(a=>a.k>=2))
salida('alternanciaIka',{datos,despues})

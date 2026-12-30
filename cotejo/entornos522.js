'use strict'
const {L,T,M,num,componentes}=require('./exacto522f'),{salida}=require('./base')
const nucleo=v=>[522,99].includes(v)
const valido=x=>x>0&&x<999
const raw=Object.entries(T).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(componentes)])
function aplanar(m,rotulos){
 return m.map(([id,g])=>{
  const t=rotulos?T[id].replace(/\*$/,'').split('-'):[]
  const v=g.flatMap((a,i)=>a.map((x,j)=>({id,G:i+1,K:j+1,x,...(rotulos?{forma:t[i].split(/[.:;']/)[j]}:{})})))
  return v
 })
}
function medir(m,rotulos=false){
 const f=aplanar(m,rotulos),centros=f.flatMap(v=>v.flatMap((t,i)=>nucleo(t.x)?[{v,i}]:[]))
 const casos=[]
 for(const {v,i} of centros)for(const u of f){
  if(u[0]?.id[0]===v[i].id[0])continue
  for(let j=1;j<u.length-1;j++){
   const z=u[j]
   if(!valido(z.x)||nucleo(z.x)&&z.id<v[i].id)continue
   function lado(d){
    let k=1
    while(valido(v[i+k*d]?.x)&&v[i+k*d].x===u[j+k*d]?.x)k++
    return k-1
   }
   const iz=lado(-1)
   if(!iz)continue
   const de=lado(1)
   if(!de||iz+de<4)continue
   const serie=(w,l)=>w.slice(l-iz,l+de+1).map(t=>rotulos?t.forma:t.x)
   casos.push({a:v[i],b:z,iz,de,serieA:serie(v,i),serieB:serie(u,j)})
  }
 }
 const cuentas=[99,522].map(x=>{
  const d=casos.filter(t=>t.a.x===x||t.b.x===x)
  return {x,ocurrencias:centros.filter(c=>c.v[c.i].x===x).length,pares:d.length,iguales:d.filter(t=>t.a.x===t.b.x).length,
   diferentes:d.filter(t=>t.a.x!==t.b.x).map(t=>[t.a.id,t.a.G,t.a.x,t.b.id,t.b.G,t.b.x,t.iz,t.de])}
 })
 return {cuentas,casos}
}
salida('entornos522',{datos:[medir(raw,true),...M.map(m=>medir(m))]})

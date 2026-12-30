'use strict'
const {clases,capas,guardar,loc,fmt,arr}=require('./base.cjs')
const z=[],p=[],cuentas=[]
for(const c of clases){
 const map=new Map(),objetivo=[93,95]
 for(const [id,a] of capas[c])for(let i=2;i<a.length-2;i++){
  for(let l=1;l<=4&&i+l+2<=a.length;l++){
   if(a.slice(i-2,i+l+2).some(t=>!t.x))continue
   const medio=arr(a.slice(i,i+l))
   if(l>1&&!medio.some(x=>objetivo.includes(x)))continue
   if(medio.some((x,k)=>x===95&&(a[i+k-1].x===28||a[i+k-2].x===28&&a[i+k-1].x===27)||
    x===93&&a[i+k-2].x===28&&a[i+k-1].x===6))continue
   const clave=[...arr(a.slice(i-2,i)),...arr(a.slice(i+l,i+l+2))].join('.')
   if(!map.has(clave))map.set(clave,[])
   map.get(clave).push({id,a,i,j:i+l,l,medio,ref:loc(a[i])})
  }
 }
 for(const x of objetivo){
  let total=0,conOtro=0,conPar=0
  for(const [clave,v] of map)for(const u of v){
   if(u.l!==1||u.medio[0]!==x)continue
   total++
   const otros=v.filter(t=>t.l===1&&t.medio[0]!==x)
   if(otros.length)conOtro++
   if(otros.some(t=>t.medio[0]===188-x))conPar++
   z.push({c,x,ref:u.ref,clave,contexto:fmt(u.a.slice(u.i-2,u.j+2)),
    otros:otros.map(t=>t.ref+'='+t.medio[0]).join(' ')})
  }
  cuentas.push({c,x,total,conOtro,conPar})
 }
 for(const v of map.values())for(const u of v)for(const w of v){
  if(!u.medio.includes(93)||!w.medio.includes(95)||u.medio.includes(95)||w.medio.includes(93))continue
  if(u.id===w.id&&u.i<w.j&&w.i<u.j)continue
  // Rechazar el relleno por signos comunes que podría retirarse sin
  // perder el contraste de los dos centros.
  if(u.medio[0]===w.medio[0]||u.medio.at(-1)===w.medio.at(-1))continue
  let iz=0,de=0
  while(u.a[u.i-iz-1]?.x&&u.a[u.i-iz-1].x===w.a[w.i-iz-1]?.x)iz++
  while(u.a[u.j+de]?.x&&u.a[u.j+de].x===w.a[w.j+de]?.x)de++
  const ventana=t=>[fmt(t.a.slice(t.i-iz,t.i)),fmt(t.a.slice(t.i,t.j)),fmt(t.a.slice(t.j,t.j+de))].join(' / ')
  p.push({c,ref93:u.ref,ref95:w.ref,iz,de,n93:u.l,n95:w.l,c93:ventana(u),c95:ventana(w)})
 }
}
guardar('marcos093',z)
guardar('alternancia',p)
guardar('recuento093',cuentas)

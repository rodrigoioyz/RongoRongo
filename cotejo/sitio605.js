'use strict'
const {matrices,plano,T,falta}=require('./tramo450'),{salida}=require('./base')
const original=id=>/^(Ab[35]|[HPQ][ra]3|H[ra]4)$/.test(id)
const anotar=(m,id,G)=>m===matrices[0]?T[id].split('-').slice(Math.max(0,G-3),G+2):undefined
function cotejar(m){
 const l=m.flatMap(([id,g])=>{
  const z=plano(g)
  return z.flatMap(({x,G},i)=>[400,445,600,605,630].includes(x)?[{id,z,i,x,G,g}]:[])
 })
 const p=[]
 for(const a of l.filter(t=>t.x===605))for(const b of l.filter(t=>t.x!==605)){
  // Al menos un componente legible e igual a cada lado. No cruzar el final.
  const longitud=d=>{
   let n=0
   while(true){
    const i=a.i+d*(n+1),j=b.i+d*(n+1),x=a.z[i]?.x
    if(falta(x)||x!==b.z[j]?.x||a.id===b.id&&(i===b.i||j===a.i))return n
    n++
   }
  }
  const iz=longitud(-1),de=longitud(1)
  if(!iz||!de)continue
  const ficha=t=>({id:t.id,G:t.G,x:t.x,grupo:t.g[t.G-1],detalle:anotar(m,t.id,t.G)})
  p.push({a:ficha(a),b:ficha(b),iz,de,ambosFuera:!original(a.id)&&!original(b.id),
   piezas:a.id[0]!==b.id[0],antes:a.z.slice(a.i-iz,a.i).map(s=>s.x),despues:a.z.slice(a.i+1,a.i+de+1).map(s=>s.x)})
 }
 return p
}
function vecinos(m){
 const f=[]
 for(const [id,g] of m){
  const z=plano(g)
  z.forEach((t,i)=>{
   if(t.x!==7)return
   for(const d of [-1,1]){
    const u=z[i+d]
    if(!u||![600,605,400].includes(u.x))continue
    f.push({id,G:t.G,lado:d,x:u.x,mismo:t.G===u.G,grupo:g[u.G-1],fuera:!original(id)})
   }
  })
 }
 return f
}
function marcados(m){
 return m.flatMap(([id,g])=>g.flatMap((a,i)=>
  a.includes(605)&&a.includes(3)?[{id,G:i+1,a,antes:g[i-1],despues:g[i+1]}]:[]))
}
salida('sitio605',{datos:matrices.map(m=>({pares:cotejar(m),vecinos:vecinos(m),marcados:marcados(m)}))})

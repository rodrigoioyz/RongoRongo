'use strict'
const {L}=require('./exacto522f'),{salida}=require('./base'),assert=require('node:assert/strict')
const {casos,diccionarios}=require('./vecinos522.json')
const {iguales}=require('./ediciones522.json')
const unico=l=>[...new Set(l)]
// Misma función que B578. Se verifica que los 17 resultados previos se conserven.
function votar({a,f,m},t,dic){
 const urnas=new Map()
 for(const v of a){
  const d=v.G-t.G
  if(!d||Math.abs(d)>3)continue
  for(const x of unico(v.k.filter(x=>dic[x]))){
   const w=dic[x].w
   f.forEach(({voz,W},j)=>{
    const p=j-d
    if(p<0||p>=m||Math.abs(p-t.z)>4||!voz.includes(w))return
    if(!urnas.has(p))urnas.set(p,new Map())
    urnas.get(p).set(d,{d,x,w,W})
   })
  }
 }
 const opciones=[...urnas].map(([p,l])=>({p,v:[...l.values()]})).sort((a,b)=>b.v.length-a.v.length||a.p-b.p)
 const pred=opciones.length&&opciones[0].v.length!==(opciones[1]?.v.length||0)?opciones[0]:null
 return {pred,opciones}
}

const nuevos=L.filter(l=>l.id!=='Cb13').flatMap(l=>l.a.flatMap(t=>{
 if(![59,99].includes(t.x)&&!(t.x>=520&&t.x<=529))return []
 const {pred}=votar(l,t,diccionarios[l.id[0]])
 const exacto=t.s==='522f'||/^0?99$/.test(t.s)
 const j=pred?.p
 const r={id:l.id,G:t.G,s:t.s,x:t.x,W:pred?l.f[j].W:null,exacto,
  voz:pred?l.f[j].voz:[],vecinos:pred?[-1,0,1].map(d=>l.f[j+d]?.voz??null):[]}
 if(exacto)assert.equal(r.W,casos.find(z=>z.id===l.id&&z.G===t.G).destino)
 return [r]
}))
assert.equal(nuevos.filter(t=>t.exacto).length,17)
function resumen(l){
 const y=l.filter(t=>t.W!=null)
 const codigos=unico(y.flatMap(t=>t.voz)).map(c=>[c,y.filter(t=>t.voz.includes(c)).length]).sort((a,b)=>b[1]-a[1]||a[0]-b[0])
 const posiciones=[0,1,2].map(i=>{
  const v=y.map(t=>t.vecinos[i]).filter(Boolean)
  return [v.filter(t=>t.includes(48)).length,v.length]
 })
 return {n:l.length,elegidos:y.length,Wdistintos:unico(y.map(t=>t.id+'-'+t.W)).length,codigos,posiciones}
}
const grupos={
 primario:t=>t.exacto,soloF:t=>t.s==='522f',sinPareja:t=>t.s==='522f'&&t.id!=='Cb5',
 comunes:t=>t.s==='522f'&&t.id!=='Cb5'&&iguales.some(v=>v.id===t.id),
 solo99:t=>t.exacto&&t.x===99,cabeza:t=>t.x===59,resto:t=>t.x>=520&&t.x!==522,
 otras522:t=>t.x===522&&t.s!=='522f'
}
const datos=Object.fromEntries(Object.entries(grupos).map(([k,p])=>[k,resumen(nuevos.filter(p))]))
salida('control522f',{datos,nuevos})

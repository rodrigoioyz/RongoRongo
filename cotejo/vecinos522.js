'use strict'
const {L}=require('./exacto522f'),{salida}=require('./base')
const corpus=L.filter(t=>t.id!=='Cb13')
const signo=x=>x>0&&x<999&&x!==99&&x!==59&&(x<520||x>=530)
const unico=l=>[...new Set(l)]
const meta=t=>/^0?99$/.test(t.s)||t.s==='522f'
function entrenar(letra){
 const filas=corpus.filter(t=>t.id[0]!==letra),cuenta=new Map(),cnt=new Map()
 let n=0
 for(const {f} of filas)for(const {voz} of f){
  n++
  for(const w of unico(voz))cnt.set(w,1+(cnt.get(w)||0))
 }
 for(const {id,f,a,m} of filas){
  const ws=unico(f.flatMap(t=>t.voz)).filter(w=>![48,14,28,196,287].includes(w)&&cnt.get(w)<=.07*n)
  for(const w of ws){
   const js=f.flatMap((t,i)=>t.voz.includes(w)?[i]:[])
   const u=[0,1,2,3].map(k=>unico(js.flatMap(j=>Array.from({length:k},(_,i)=>(j+i)%m))).length/m)
   for(const {k,z} of a){
    const r=Math.min(m-1,z+1)-Math.max(0,z-1)+1
    const ok=js.some(j=>Math.abs(j-z)<=1)
    for(const x of unico(k.filter(signo))){
     const key=x+'-'+w
     if(!cuenta.has(key))cuenta.set(key,{x,w,h:0,e:0,ids:new Set()})
     const t=cuenta.get(key)
     t.e+=u[r]
     if(ok){t.h++;t.ids.add(id)}
    }
   }
  }
 }
 const viables=[...cuenta.values()].filter(t=>t.ids.size>=3&&unico([...t.ids].map(s=>s[0])).length>=2&&t.h>=2*t.e)
 viables.sort((a,b)=>(b.h-b.e)-(a.h-a.e)||b.h-a.h||a.w-b.w)
 const dic={}
 for(const {x,w,h,e,ids} of viables)if(!dic[x])dic[x]={w,h,e,ids:[...ids]}
 return dic
}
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
const diccionarios=Object.fromEntries([...'ABCE'].map(c=>[c,entrenar(c)]))
const casos=corpus.flatMap(l=>l.a.filter(meta).map(t=>{
 const {id,f}=l,{pred,opciones}=votar(l,t,diccionarios[id[0]])
 const ambos=!!pred&&pred.v.some(b=>b.d>0)&&pred.v.some(b=>b.d<0)
 const w=f.flatMap((a,i)=>a.voz.includes(48)?[i]:[])
 return {id,G:t.G,s:t.s,centro:f[t.z].W,destino:pred?f[pred.p].W:null,votos:pred?.v.length||0,ambos,
  ariki:w.map(i=>f[i].W),base:w.includes(t.z),acierto:pred?w.includes(pred.p):null,
  cerca:pred?w.some(i=>Math.abs(i-pred.p)<=1):null,opciones}
}))
function tabla(l){
 return [l.length,...['acierto','cerca','base'].map(k=>l.filter(t=>t[k]).length)]
}
const resumen=['todos','522f','099'].map(tipo=>{
 const c=casos.filter(t=>tipo==='todos'||(tipo==='522f')===(t.s==='522f'))
 return {tipo,n:c.length,elegidos:tabla(c.filter(t=>t.votos)),varios:tabla(c.filter(t=>t.votos>=2)),ambos:tabla(c.filter(t=>t.ambos))}
})
salida('vecinos522',{resumen,casos,diccionarios})

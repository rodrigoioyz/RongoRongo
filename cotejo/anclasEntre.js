'use strict'
const {L}=require('./cadenaEntre'),{salida}=require('./base'),assert=require('node:assert/strict')
const corpus=L.filter(t=>t.id!=='Cb13'),unico=l=>[...new Set(l)]
const signo=x=>x>0&&x<999&&x!==99&&x!==59&&(x<520||x>=530)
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

const dic=entrenar('A')
assert.deepEqual(dic,require('./vecinos522.json').diccionarios.A)
const aa=L.find(l=>l.id==='Aa2'),{a,f}=aa
const blancos=[6,194,95,40]
const prueba=(radio,veto)=>{
 const centros=[]
 for(const v of a){
  if(Math.abs(v.G-80)>radio||v.G===80)continue
  if(veto==='exterior'&&[79,81].includes(v.G))continue
  for(const x of unico(v.k.filter(x=>dic[x]))){
   const w=dic[x].w
   if(veto!=='libre'&&blancos.includes(w))continue
   for(const t of f)if(t.voz.includes(w)){
    const p=t.lectura-(v.G-80)
    if(p>=1&&p<=f.length&&Math.abs(p-(a[79].z+1))<=4)centros.push({G:v.G,x,w,W:t.W,propone:f[p-1].W})
   }
  }
 }
 const votos=unico(centros.map(t=>t.propone)).map(W=>[W,unico(centros.filter(t=>t.propone===W).map(t=>t.G)).length]).sort((l,r)=>r[1]-l[1]||l[0]-r[0])
 return {radio,veto,centros,votos,eleccion:votos.length&&votos[0][1]!==votos[1]?.[1]?votos[0][0]:null}
}
const pruebas=['exterior','sinPalabras','libre'].flatMap(k=>[3,6,10].map(r=>prueba(r,k)))
const independientes=[11,7,4,600].map((x,i)=>{
 const p=blancos[i],rows=corpus.filter(l=>l.id[0]!=='A').flatMap(({id,a,f})=>a.flatMap(t=>{
  if(!t.k.includes(x))return []
  return [{id,G:t.G,s:t.s,centro:f[t.z].W,acierto:f.slice(Math.max(0,t.z-1),t.z+2).some(u=>u.voz.includes(p))}]
 }))
 return {x,p,seleccion:dic[x],n:rows.length,aciertos:rows.filter(z=>z.acierto).length,objetos:unico(rows.filter(z=>z.acierto).map(z=>z.id[0])),lineas:unico(rows.filter(z=>z.acierto).map(z=>z.id))}
})
const proj=a.slice(77,82).map(t=>[t.G,t.s,f[t.z].W])
salida('anclasEntre',{proj,pruebas,independientes})

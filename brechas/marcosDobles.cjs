'use strict'
// B866. Ventanas simples y dobles entre vecinos numéricos iguales.
// No equivalen necesariamente a variantes de un pasaje paralelo.
const {tabla}=require('./base.cjs')
const {series,ed,ok,etiqueta}=require('./tercera003.cjs')
const familia=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const marca=(u,v)=>u.g===v.g?'.':'-'
const muestra=[],foco=[],resumen=[],ejemplos=[]
for(const c of ed){
 const L=series(c),simples=new Map(),dobles=[]
 for(const [id,a] of L){
  for(let i=0;i<a.length;){
   const t=a[i],x=t.x
   if(!ok(x)){i++;continue}
   let j=i+1
   while(a[j]?.x===x)j++
   const n=j-i,u=a[i-1],v=a[j],z=a[j-1],r=n===1?'simple':n>2?'larga':t.g===z.g?'dentro':t.n===1&&z.n===1?'libres':'mixta'
   const valido=ok(u?.x)&&ok(v?.x)
   const borde=(u?.x??'X')+ (u?marca(u,t):'?')+'X'+(v?marca(z,v):'?')+(v?.x??'X')
   const obj={c,x,ref:t.ref,k:t.k,n,r,borde,valido:+valido,entorno:etiqueta(a.slice(Math.max(0,i-1),j+1))}
   if([129,30,32].includes(x))foco.push(obj)
   if(valido&&n<=2){
    const key=x+'_'+borde
    if(n===1){
     if(!simples.has(key))simples.set(key,[])
     simples.get(key).push(obj)
    }else dobles.push({key,...obj})
   }
   i=j
  }
 }
 for(const {key,...d} of dobles){
  const b=simples.get(key)||[]
  const otros=b.filter(t=>familia(t.ref)!==familia(d.ref))
  const misma=b.filter(t=>t.ref[0]===d.ref[0])
  const fila={...d,simples:b.length,misma_pieza:misma.length,otra_familia:otros.length}
  muestra.push(fila)
  if(!b.length)continue
  const t=otros[0]||misma[0]||b[0]
  ejemplos.push({...fila,ejemplo:t.ref,componente:t.k,simple:t.entorno})
 }
 for(const r of ['dentro','libres','mixta'])for(const sub of ['todo','ABCE','externo']){
  const a=muestra.filter(t=>t.c===c&&t.r===r&&(sub==='todo'||'ABCE'.includes(t.ref[0])===(sub==='ABCE')))
  const b=a.filter(t=>t.simples)
  resumen.push({c,r,sub,evaluables:a.length,con_simple:b.length,codigos:new Set(b.map(t=>t.x)).size,misma_pieza:b.filter(t=>t.misma_pieza).length,otra_familia:b.filter(t=>t.otra_familia).length})
 }
}
tabla('resumenMarcosDobles',resumen)
tabla('marcosEjes',foco)
tabla('ejemplosDobles',ejemplos)
for(const c of ed)tabla('marcosDobles'+c,muestra.filter(t=>t.c===c))

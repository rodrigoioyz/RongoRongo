'use strict'
// B808. Las fronteras de los grupos se guardan aun cuando se comparan componentes.
const {grupos,ediciones}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const entorno=[],casos=[],totales=[],control=[]
for(const c of ediciones){
 const tramos=Array.from(grupos(c),b=>b.flatMap(t=>t.v.map((v,j)=>({t,v,j}))))
 for(const a of tramos)for(const [i,{t,v,j}] of a.entries()){
  if([4,50].includes(v)&&[255,760].includes(a[i-1]?.v)&&a[i+1]?.v===2)
   control.push({c,ref:t.ref,k:j+1,izq:a[i-1].t.raw,grupo:t.raw,der:a[i+1].t.raw,
    ventana:a.slice(Math.max(0,i-2),i+3).map(z=>z.v).join(' ')})
  if(v!==760)continue
  const y=a[i+1],z=a[i+2]
  casos.push({c,ref:t.ref,k:j+1,grupo:t.raw,anterior:a[i-1]?.v??'-',siguiente:y?.v??'-',
   union:y?(y.t===t?'dentro':'entre'):'-',grupoSig:y?.t.raw??'-',otro:z?.v??'-',grupoOtro:z?.t.raw??'-'})
 }
 for(const r of [1,2]){
  const dic=new Map()
  for(const a of tramos)for(let i=r;i<a.length-r;i++){
   const {v,t,j}=a[i]
   if(![4,50].includes(v))continue
   const izq=a.slice(i-r,i).map(x=>x.v).join(' '),der=a.slice(i+1,i+r+1).map(x=>x.v).join(' ')
   const marco=izq+' _ '+der
   const fila={c,r,marco,ref:t.ref,k:j+1,x:v,grupo:t.raw,aislado:+t.solo,
    izqUnida:+(a[i-1].t===t),derUnida:+(a[i+1].t===t),antes:a[i-1].t.raw,despues:a[i+1].t.raw}
   if(!dic.has(marco))dic.set(marco,[])
   dic.get(marco).push(fila)
  }
  const comun=a=>new Set(a.map(q=>q.x)).size===2
  const mixtos=[...dic.values()].filter(comun)
  entorno.push(...mixtos.flat())
  totales.push({c,r,centros:[...dic.values()].flat().length,entornos:dic.size,mixtos:mixtos.length,
   ambosAislados:mixtos.filter(a=>comun(a.filter(z=>z.aislado))).length,
   eg760:mixtos.filter(a=>a[0].marco==='760 _ 2').length})
 }
}
assert(casos.filter(t=>t.c==='T'&&t.siguiente===50&&t.otro===2).length>=2)
tabla('marcosComponente',entorno)
tabla('tiras760',casos)
tabla('revision760',control)
tabla('cortes760',totales)

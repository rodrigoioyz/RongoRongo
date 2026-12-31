'use strict'
// B868. El emparejamiento por orden no consulta los numerales.
const {tabla}=require('./base.cjs')
const {filas,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {seriesPuras,numeros}=require('./numeroLocal.cjs')
const familias={
 tamaiti:[91,[23]],mago:[730,[148]],nuku:[95,[78]],
 ika_kahi:[700,[169,136]],hetu:[8,[184,427]],marama:[40,[77]],
 hokohuki:[22,[176]],manu:[600,[40]],tagata:[200,[28,104,245]],
 rakau:[10,[664,666]],kihikihi:[30,[123]]
}
const elige=(f,c)=>t=>{
 if(f==='tamaiti'&&c==='RRC')return /^(90a)(\.90a)*$/.test(t.raw)
 if(f==='rakau')return c==='RRC'&&/^10f(\.10f)*$/.test(t.raw)
 return t.x===familias[f][0]
}
function pares(f,c,juntar=true){
 const out=[],ws=familias[f][1]
 for(const {id,y} of filas){
  const a=seriesPuras(id,c,elige(f,c),juntar)
  const b=y.flatMap((w,i)=>w.some(z=>ws.includes(z))?[{W:i+1,w}]:[])
  if(a.length||b.length)out.push({id,a,b,igual:a.length===b.length})
 }
 return out
}
module.exports={familias,elige,pares}
if(require.main===module){
 const resumen=[],registro=[],ordenados=[]
 for(const c of ed)for(const f of Object.keys(familias)){
  if(f==='rakau'&&c!=='RRC')continue
  for(const juntar of [true,false]){
   const p=pares(f,c,juntar),u=p.filter(t=>t.igual)
   const d=[]
   for(const {id,a,b,igual} of p){
    if(juntar)registro.push({c,f,id,graficos:a.length,orales:b.length,igual:+igual,G:a.map(t=>t.G+'='+t.raw).join(' | '),W:b.map(t=>t.W+'='+glosa(t.w)).join(' | ')})
    if(!igual)continue
    for(const [i,t] of a.entries()){
     const {W,w}=b[i],nums=numeros(w)
     const par={c,f,id,G:t.G,raw:t.raw,n:t.n,modo:t.modo,W,voz:glosa(w),numerales:nums.join('/'),dos:+nums.includes(2),tres:+nums.includes(3),tupu:+w.includes(125)}
     if(juntar)ordenados.push(par)
     d.push(par)
    }
   }
   const stats={c,f,juntar:+juntar,lineasG:p.filter(t=>t.a.length).length,lineasW:p.filter(t=>t.b.length).length,ambos:p.filter(t=>t.a.length&&t.b.length).length,iguales:u.length,pares:d.length}
   for(const n of [1,2,3]){
    const L=d.filter(t=>t.n===n)
    stats['n'+n]=L.length
    for(const k of ['dos','tres','tupu'])stats[k+n]=L.filter(t=>t[k]).length
   }
   resumen.push(stats)
  }
 }
 tabla('numeroNombres',resumen)
 tabla('ordenNombres',ordenados)
 for(const c of ed)tabla('coberturaNombres'+c,registro.filter(t=>t.c===c))
}

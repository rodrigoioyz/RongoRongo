'use strict'
// B885. Etiquetado por superficie del W, antes de cotejar con el catálogo.
const {filas,glosa}=require('./tupu.cjs')
const {tabla,assert}=require('./base.cjs')
const focos='ihe hokohuki huki ua vero toki tuu'.split(' ')
const palabras=w=>glosa(w).split(/\s+/).filter(Boolean)
const seg=[],cuenta=[],pares=[]
function marca(a,i){
 const ant=a[i-1]
 if(i===0)return 'inicio'
 if(['te','to','tona'].includes(ant))return 'nominal'
 if(['ka','ku','kua'].includes(ant))return 'verbal'
 if(ant==='ihe'&&a[i]==='ihe')return 'copia'
 return 'otro'
}
for(const {id,y} of filas){
 const L=y.map(palabras)
 for(const [j,a] of L.entries()){
  for(const [i,z] of a.entries())if(focos.includes(z)){
   seg.push({id,W:j+1,pos:i+1,z,tipo:marca(a,i),ant:a[i-1]||'-',sig:a[i+1]||'-',voz:glosa(y[j])})
  }
  for(const k of [j,j+1]){
   if(!L[k])continue
   const p=k===j?[a]:[a,L[k]]
   if(k===j?!a.includes('ihe')||!a.includes('hokohuki'):
    !(a.includes('ihe')&&L[k].includes('hokohuki')||a.includes('hokohuki')&&L[k].includes('ihe')))continue
   const primero=k===j?p.flat().find(t=>['ihe','hokohuki'].includes(t)):
    (a.includes('ihe')&&L[k].includes('hokohuki')?'ihe':'hokohuki')
   pares.push({id,W:j+1,fin:k+1,primero,voz:y.slice(j,k+1).map(glosa).join(' / ')})
  }
 }
}
for(const z of focos)for(const obj of ['A','B','C','E','total']){
 const L=seg.filter(t=>t.z===z&&(obj==='total'||t.id[0]===obj))
 const N={z,obj,n:L.length,W:new Set(L.map(t=>t.id+'#'+t.W)).size}
 for(const k of ['inicio','nominal','verbal','copia','otro'])N[k]=L.filter(t=>t.tipo===k).length
 N.antes_te=L.filter(t=>t.ant==='te').length
 N.antes_to=L.filter(t=>t.ant==='to'||t.ant==='tona').length
 cuenta.push(N)
}
module.exports={palabras,marca,seg,pares,focos}
if(require.main===module){
 assert(filas.length===83&&filas.reduce((n,t)=>n+t.y.length,0)===4222)
 assert(seg.filter(t=>t.z==='ihe').length===116&&seg.filter(t=>t.z==='hokohuki').length===128)
 tabla('marcasPunta',seg)
 tabla('cuentaPunta',cuenta)
 tabla('encuentrosPunta',pares)
}

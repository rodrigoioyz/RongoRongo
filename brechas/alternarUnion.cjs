'use strict'
// B871. La cantidad no cambia. Solo varía el límite entre las dos copias.
// Se conserva la estructura de todos los grupos circundantes en la ventana.
const {tabla}=require('./base.cjs')
const {series,ok,ed,etiqueta}=require('./tercera003.cjs')
const fam=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const borde=(a,i)=>a[i].g===a[i+1].g?'.':'-'
const lista=[],res=[]
for(const c of ed){
 const dentro=[],fuera=[]
 for(const [id,a] of series(c))for(let i=1;i+2<a.length;i++){
  const t=a[i],u=a[i+1]
  if(!ok(t.x)||t.x!==u.x||a[i-1].x===t.x||a[i+2].x===t.x)continue
  if(!ok(a[i-1].x)||!ok(a[i+2].x))continue
  const b={a,i,id,ref:t.ref,k:t.k,x:t.x}
  if(t.g===u.g)dentro.push(b)
  else fuera.push(b)
 }
 for(const p of dentro)for(const q of fuera){
  if(p.x!==q.x)continue
  const dist=dir=>{
   let n=0
   for(;;){
    const j=p.i+(dir>0?1:0)+dir*(n+1),k=q.i+(dir>0?1:0)+dir*(n+1)
    const x=p.a[j]?.x
    if(!ok(x)||x!==q.a[k]?.x||borde(p.a,dir>0?j-1:j)!==borde(q.a,dir>0?k-1:k))return n
    n++
   }
  }
  const l=dist(-1),r=dist(1)
  if(!l||!r)continue
  const muestra=t=>etiqueta(t.a.slice(t.i-l,t.i+2+r))
  const puro=p.a[p.i].n===2&&q.a[q.i].n===1&&q.a[q.i+1].n===1
  lista.push({c,x:p.x,unido:p.ref,k:p.k,abierto:q.ref,j:q.k,izq:l,der:r,total:l+r,puro:+puro,otras_familias:+(fam(p.id)!==fam(q.id)),mismo_texto:+(p.id[0]===q.id[0]),tramo1:muestra(p),tramo2:muestra(q)})
 }
 for(const n of [1,2])for(const z of ['todos','puros']){
  const a=lista.filter(t=>t.c===c&&t.izq>=n&&t.der>=n&&(z==='todos'||t.puro))
  res.push({c,vecinos_por_lado:n,z,evaluables_unidos:dentro.filter(t=>z==='todos'||t.a[t.i].n===2).length,evaluables_abiertos:fuera.filter(t=>z==='todos'||t.a[t.i].n===1&&t.a[t.i+1].n===1).length,pares:a.length,unidos:new Set(a.map(t=>t.unido+'/'+t.k)).size,abiertos:new Set(a.map(t=>t.abierto+'/'+t.j)).size,entre_familias:a.filter(t=>t.otras_familias).length,codigos:[...new Set(a.map(t=>t.x))].sort((a,b)=>a-b).join('/')})
 }
}
tabla('alternarUnion',lista.sort((a,b)=>b.total-a.total))
tabla('alternarUnionResumen',res)

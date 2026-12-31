'use strict'
// B831. Admitir el tipo de ampliación de Hv11 y variar la identidad del cuerpo libremente.
const {tabla}=require('./base.cjs')
const {series,ed,ok,etiqueta}=require('./tercera003.cjs')
const casos=[],sumas=[]
for(const c of ed){
 const p=[]
 for(const [id,a] of series(c)){
  for(const [i,u] of a.entries()){
   if(u.x!==74)continue
   for(let h=1;h<=9;h++){
    const v=a[i+h]
    if(!v||!ok(v.x))break
    if(v.x!==50)continue
    for(let k=2;k<=10&&i+h+k<a.length;k++){
     const j=i+h+k,w=a.slice(i,j+1)
     if(!w.every(t=>ok(t.x)))break
     if(a[j].x!==3||a[j].k!==a[j].n||h+k>11)continue
     const fila={c,id,inicio:u.ref,k:u.k,centro:v.ref,parte:v.k,fin:a[j].ref,parte3:a[j].k,
      masIzq:h-1,masDer:k-2,extras:h+k-3,aislado:+(v.n===1),anterior:a[i-1]?.x||'-',
      x:a[j-1].x,grupos:etiqueta(w)}
     p.push(fila)
    }
   }
  }
 }
 casos.push(...p)
 for(const limite of [2,4,8]){
  const a=p.filter(t=>t.extras<=limite)
  sumas.push({c,limite,caminos:a.length,extremos:new Set(a.map(t=>t.inicio+'/'+t.k+'..'+t.fin+'/'+t.parte3)).size,
   lineas:[...new Set(a.map(t=>t.id))].join(',')||'-'})
 }
}
tabla('ampliaciones3',casos)
tabla('limitesAmpliacion3',sumas)

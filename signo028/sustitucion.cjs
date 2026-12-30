'use strict'
const {clases,sitios,seq,guardar,fmt,arr}=require('./base.cjs')
const grupos={brazo:[300,74],brazo021:[300,74,21],figura:[642],otra:[302],ampliado:[642,43],
 par:[6,93],inverso:[93,6],corto:[95],base:[73],directo:[28,95],vuelta:[95,28]}
const filas=[],r=[],pares=[]
for(const c of clases){
 const listas={}
 for(const [tipo,p] of Object.entries(grupos)){
  const d=[]
  for(const {a,i,t,ref,tramo} of sitios(c)){
   if(!seq(a,i,p))continue
   const ini=i+p.length,izq=a.slice(Math.max(i-2,0),i),der=a.slice(ini,ini+2)
   const fila={c,tipo,ref,antes:fmt(izq),objetivo:tramo(0,p.length-1),despues:fmt(der)}
   if(!['corto','base'].includes(tipo))filas.push(fila)
   d.push({...fila,iz:arr(izq).reverse(),de:arr(der)})
  }
  listas[tipo]=d
 }
 for(const [x,y] of [['corto','par'],['corto','inverso'],...['brazo','brazo021','figura','ampliado','otra'].map(z=>['base',z])]){
  for(const n of [1,2]){
   const ok=d=>d.iz.length>=n&&d.de.length>=n&&d.iz.slice(0,n).every(Boolean)&&d.de.slice(0,n).every(Boolean)
   const a=listas[x].filter(ok),b=listas[y].filter(ok)
   let lados=0,izq=0,der=0
   for(const u of a)for(const v of b){
    const igual=k=>u[k].slice(0,n).every((z,j)=>z===v[k][j])
    const l=igual('iz'),h=igual('de')
    if(l)izq++
    if(h)der++
    if(l&&h)lados++
    if(l||h)pares.push({c,x,y,n,refA:u.ref,refB:v.ref,izq:+l,der:+h,
     A:[u.antes,u.objetivo,u.despues].join(' / '),B:[v.antes,v.objetivo,v.despues].join(' / ')})
   }
   r.push({c,x,y,n,nX:listas[x].length,nY:listas[y].length,legiblesX:a.length,legiblesY:b.length,pares:a.length*b.length,izq,der,lados})
  }
 }
}
guardar('sustitucion',r)
guardar('coincidencias',pares)
guardar('objetivos',filas)

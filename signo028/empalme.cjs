'use strict'
const {clases,sitios,seq,guardar,fmt,loc}=require('./base.cjs')
const filas=[],vuelta=[],contactos=[]
for(const c of clases)for(const {id,i,a,v,ref,tramo} of sitios(c)){
 if(v(0)===1&&v(1)&&v(2)===1&&v(3)&&v(4)===7){
  const b=a.findIndex((t,j)=>j>=i+5&&j<=i+17&&t.x===34)
  const limpio=b!==-1&&a.slice(i+5,b).every(t=>t.x)
  filas.push({c,ref,inicio:tramo(0,4),tras007:tramo(5,7),fin034:limpio?loc(a[b]):'-',
   intervalo:limpio?fmt(a.slice(i+5,b)):'?',longitud:limpio?b-i-5:'?'})
 }
 if(seq(a,i,[1,74,1,74])){
  const w=[]
  for(let j=0;j<a.length;j++)if(seq(a,j,[28,95]))w.push(j)
  const d=w.length===1?i-w[0]:null
  vuelta.push({c,ref,contexto:tramo(-5,10),ref028:d===null?'-':loc(a[w[0]]),d,
   continuo:d===null?'-':+a.slice(Math.min(i,w[0]),Math.max(i+4,w[0]+2)).every(t=>t.x)})
 }
 if(seq(a,i,[1,9,5]))contactos.push({c,ref,antes:tramo(-4,-1),desde:tramo(0,10)})
}
guardar('empalme',filas)
guardar('vuelta',vuelta)
guardar('contactos',contactos)

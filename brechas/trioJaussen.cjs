'use strict'
// B979. Forma de la entrada de 1893 p.29. Separar semejanza editorial y concordancia oral.
const {S,filas,glosa}=require('./tupu.cjs'),{tabla,assert}=require('./base.cjs'),{ed,ok,config,etiqueta}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const T=[],F=[],P=[]
for(const c of ed){
 const m=new Map(datos(c).flatMap(({id,g})=>g.map(t=>[t.ref,id])))
 let n=0
 for(const [id,a]of S[c])for(let i=0;i+2<a.length;i++){
  const t=a.slice(i,i+3)
  if(t.some(z=>!ok(z.x)))continue
  n++
  const [x,y,z]=t.map(k=>k.x)
  if(!(x===22&&(y===6||z===74)||[4,73,10].includes(x)&&y===6&&[3,30,74].includes(z)))continue
  T.push({c,id,ref:t[0].ref,fin:t[2].ref,x,y,z,cortes:config(t),grupo:etiqueta(t),voz:m.get(t[0].ref)||'-'})
 }
 const g=T.filter(t=>t.c===c)
 F.push({c,lineas:S[c].size,ternas:n,n226:g.filter(t=>t.x===22&&t.y===6).length,n22X74:g.filter(t=>t.x===22&&t.z===74).length,n22674:g.filter(t=>t.x===22&&t.y===6&&t.z===74).length})
}
for(const {id,y}of filas)for(let i=0;i<y.length;i++){
 const w=y.map(glosa).slice(i,i+3)
 const x=w.join(' / ')
 const h=/\bhokohuki\b/.test(w[0])&&/\bhokohuki\b.*\bhua(?:a?ga)?\b/.test(w.slice(0,2).join(' / '))
 const mano=/\brima\b/.test(w[0])&&/\bhua(?:a?ga)?\b/.test(w[0])
 const tres=/\bhokohuki\b.*\brima\b.*\b(?:hua|huaga|huaaga|kihikihi|maro)\b|\b(?:hua|huaga|huaaga|kihikihi|maro)\b.*\brima\b.*\bhokohuki\b/.test(x)
 if(h||mano||tres)P.push({id,W:i+1,h:+h,mano:+mano,tres:+tres,voces:x})
}
assert(F.every(t=>t.n22674===1))
tabla('trioJaussen',T);tabla('cuentaTrio',F);tabla('vozTrio',P)

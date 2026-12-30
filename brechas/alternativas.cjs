'use strict'
const {loc,fmt,assert,tabla}=require('./base.cjs')
const {capas}=require('../signo028/base.cjs')
const fs=require('node:fs'),path=require('node:path')
function leer(p){
 const [h,...filas]=fs.readFileSync(path.join(__dirname,'../signo028',p+'.tsv'),'utf8').trimEnd().split(/\r?\n/)
 return filas.map(l=>Object.fromEntries(l.split('\t').map((v,i)=>[h.split('\t')[i],v])))
}
const ocultos=leer('ocultos'),previos=leer('bordes')
const opciones=[],resumen=[],sensibilidad=[]
function indices(a,n,salto){
 const d=new Map()
 for(let i=0;i<a.length;i++)for(let largo=n;largo<=n+salto;largo++){
  const t=a.slice(i,i+largo)
  if(t.length!==largo||t.some(x=>!x.x))continue
  for(const j of largo===n?[-1]:Array.from({length:n-1},(_,h)=>h+1)){
   const k=t.filter((x,h)=>j!==h).map(x=>x.x).join('.')
   if(!d.has(k))d.set(k,new Map())
   d.get(k).set(i+'_'+largo,{i,e:i+largo,k})
  }
 }
 return new Map([...d].filter(([,g])=>g.size===1).map(([k,g])=>[k,[...g.values()][0]]))
}
// Enumerar todos los caminos óptimos, agregando por máscara de hitos conservados.
function alinear(a,b,sust,apertura){
 const memo=new Map()
 function dp(i,j,antes){
  const key=[i,j,antes].join('.')
  if(memo.has(key))return memo.get(key)
  if(i===a.length&&j===b.length)return {coste:0,estados:new Map([[0,1]])}
  let coste=Infinity,estados=new Map()
  const paso=(di,dj,tipo,precio,flag=0)=>{
   const o=dp(i+di,j+dj,tipo),c=precio+o.coste
   if(c>coste)return
   if(c<coste){coste=c;estados=new Map()}
   for(const [k,v] of o.estados)estados.set(k|flag,(estados.get(k|flag)||0)+v)
  }
  if(i<a.length&&j<b.length){
   const x=a[i].x,y=b[j].x
   paso(1,1,0,x===y?0:sust,x===y?({7:1,34:2,670:4}[x]||0):0)
  }
  if(i<a.length)paso(1,0,1,2+(antes===1?0:apertura))
  if(j<b.length)paso(0,1,2,2+(antes===2?0:apertura))
  const ret={coste,estados};memo.set(key,ret);return ret
 }
 const {coste,estados}=dp(0,0,0)
 const count=mask=>[...estados].filter(([k])=>(k&mask)===mask).reduce((s,[,v])=>s+v,0)
 assert(Number.isSafeInteger(count(0)))
 return {sust:sust/2,apertura:apertura/2,coste:coste/2,caminos:count(0),con007:count(1),con034:count(2),
  con670:count(4),con007y034:count(3),tres:count(7)}
}
for(const previo of previos){
 const {c,id,con}=previo,n=+previo.n,salto=+previo.salto
 const todo=o=>capas[c].filter(([s])=>s[0]===o).flatMap(([,a])=>a)
 const Q=todo('Q'),P=todo(con)
 const {inicio,fin}=ocultos.find(t=>t.id===id&&t.c===c)
 const l=Q.findIndex(t=>loc(t)===inicio),r=1+Q.findIndex(t=>loc(t)===fin)
 assert(l>0&&r>l)
 const iq=indices(Q.map((t,i)=>i>=l&&i<r?{x:0}:t),n,salto),ip=indices(P,n,salto)
 const ambos=[...iq.values()].filter(t=>ip.has(t.k)).map(q=>({q,p:ip.get(q.k)}))
 const iz=ambos.filter(({q})=>q.e<=l&&q.i>=l-16),de=ambos.filter(({q})=>q.i>=r&&q.e<=r+16)
 const todas=[]
 for(const a of iz)for(const b of de){
  const nq=b.q.i-a.q.e,np=b.p.i-a.p.e
  if(np<0||np>60)continue
  const q=Q.slice(a.q.e,b.q.i),p=P.slice(a.p.e,b.p.i)
  const lq=Q[a.q.e-1].id!==Q[b.q.i].id,lp=P[a.p.e-1].id!==P[b.p.i].id
  const dudoso=[...q,...p].some(x=>[0,128,999].includes(x.x))
  const d=lq||lp||dudoso?'?':nq-np
  const sitio=(v,t)=>loc(v[t.i])+' '+fmt(v.slice(t.i,t.e))
  const row={c,id,con,n,salto,izq:a.q.k,der:b.q.k,Q1:sitio(Q,a.q),Q2:sitio(Q,b.q),
   otro1:sitio(P,a.p),otro2:sitio(P,b.p),nq,np,cambioQ:+lq,cambioOtro:+lp,dudoso:+dudoso,d}
  todas.push(row)
  if(/8$/.test(id))opciones.push(row)
  if(process.argv.includes('--detalle'))console.log(JSON.stringify(row))
  if(d!=='?'&&/8$/.test(id)&&a.q.k==='400.7'&&b.q.k==='670.74'){
   const A=Q.slice(a.q.e,b.q.e-1),B=P.slice(a.p.e,b.p.e-1)
   for(const x of [7,34,670])for(const v of [A,B])assert.equal(v.filter(t=>t.x===x).length,1)
   for(const s of [2,3,4])for(const h of [0,2])sensibilidad.push({c,Q:fmt(A),P:fmt(B),...alinear(A,B,s,h)})
  }
 }
 assert.equal(todas.length,+previo.pares)
 const f=todas.filter(t=>t.d!=='?')
 resumen.push({c,id,con,n,salto,total:todas.length,medibles:f.length,diferencias:[...new Set(f.map(t=>t.d))].join(',')})
}
assert.equal(resumen.length,72)
assert.equal(sensibilidad.length,18)
tabla('alternativas',opciones)
tabla('balances',resumen)
tabla('alineaciones',sensibilidad)

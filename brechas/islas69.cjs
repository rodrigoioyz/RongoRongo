'use strict'
// B773. node brechas/islas69.cjs cotejo [--verificar]
const {T,loc,fmt,tabla}=require('./base.cjs')
const {grupos}=require('./reservaRRC.cjs')
const {conocido}=require('./huecos69.cjs')
const resultados=[],conteo=[]
const eq=(a,b)=>a?.x===b?.x
const tiene=(a,x)=>a.some(t=>t.x===x)
const codigo=a=>a.map(t=>t.x).join('.')
const lista=a=>fmt(a)||'0'
for(const [capa,tramos] of [['T',T.tramos],['RRC',grupos('numerico')]]){
 const idx=new Map(),unicos=new Map()
 for(const {o,id,a} of tramos){
  if(conocido(id))continue
  for(let i=3;i<=a.length-3;i++)for(let u=0;u<=5&&i+u+3<=a.length;u++){
   const li=a.slice(i-3,i),ld=a.slice(i+u,i+u+3)
   if(new Set([...li,...ld].map(t=>t.x)).size<4)continue
   const clave=codigo(li)+'|'+codigo(ld),reg={o,li,ld,centro:a.slice(i,i+u)}
   if(!idx.has(clave))idx.set(clave,new Map())
   const mapa=idx.get(clave)
   mapa.set(o,mapa.has(o)?null:reg)
  }
 }
 for(const [clave,mapa] of idx){
  const casos=[...mapa.values()].filter(Boolean).sort((a,b)=>a.o.localeCompare(b.o,'en'))
  for(let i=0;i<casos.length;i++)for(const b of casos.slice(i+1)){
   const a=casos[i],l=a.centro.slice(),r=b.centro.slice()
   let izA=a.li.at(-1),izB=b.li.at(-1),deA=a.ld[0],deB=b.ld[0]
   while(l.length&&r.length&&eq(l[0],r[0])){izA=l.shift();izB=r.shift()}
   while(l.length&&r.length&&eq(l.at(-1),r.at(-1))){deA=l.pop();deB=r.pop()}
   if(!l.length&&!r.length)continue
   const pos=[izA,deA,izB,deB].map(loc).join('/')
   if(unicos.has(pos))continue
   unicos.set(pos,{pos,l,r,clave})
  }
 }
 for(const signo of [6,9]){
  const hallados=[]
  for(const {pos,l,r,clave} of unicos.values()){
   if(tiene(l,signo)===tiene(r,signo))continue
   const [con,sin]=tiene(l,signo)?[l,r]:[r,l]
   const tipo=sin.length?'alternancia':con.length===1?'aislado':'bloque'
   hallados.push({capa,signo,tipo,pos,izq:lista(l),der:lista(r),anclas:clave})
  }
  resultados.push(...hallados)
  conteo.push({capa,signo,zonasDiferentes:unicos.size,desiguales:hallados.length,
   ...Object.fromEntries(['aislado','bloque','alternancia'].map(x=>[x,hallados.filter(t=>t.tipo===x).length]))})
 }
}
tabla('islas69',conteo)
tabla('islas69detalle',resultados)

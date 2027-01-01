'use strict'
// B967. Un único componente distinto, conservando los límites del grupo y sus vecinos.
const {tabla,assert}=require('./base.cjs'),{S}=require('./tupu.cjs'),{D,voz}=require('./marcos226.cjs')
const {numero}=require('./tercera003.cjs')
const lineas=[],H=new Map(),P=[],R=[],V=[]
for(const {id,g,y}of D)for(const t of g)V.push([t.ref,{id,W:t.W,ventana:y.slice(Math.max(0,t.W-3),t.W+2).map(voz).join(' / ')}])
const map=new Map(V)
for(const [id,a] of S.RRC){
 const g=a.filter(t=>t.k===1)
 lineas.push(g)
 for(const [j,t]of g.entries())for(const [i,u]of t.raw.split('.').entries()){
  const x=+(/^(\d+)[a-zA-Z]*$/.exec(u)?.[1]||0)
  if(!x||x===128||x>=999)continue
  const b=t.raw.split('.');b[i]='_'
  const m=b.join('.')
  if(!H.has(m))H.set(m,[])
  H.get(m).push({id,g,j,i,x,t,u})
 }
}
const valido=t=>t&&!/[?]|(^|\.)(?:0|999|128)(\.|$)/.test(t.raw)
function brazo(a,b,d){
 let k=0
 while(true){
  const x=a.g[a.j+d*(k+1)],y=b.g[b.j+d*(k+1)]
  if(!valido(x)||!valido(y)||x.g!==a.t.g+d*(k+1)||y.g!==b.t.g+d*(k+1)||x.raw!==y.raw)return k
  k++
 }
}
for(const [m,l] of H)for(const a of l.filter(t=>t.x===226)){
 const v=map.get(a.t.ref)
 R.push({ref:a.t.ref,literal:a.t.raw,parte:a.i+1,base:m,voz:v?.id||'-',W:v?.W||'-'})
 for(const b of l){
  if(b.x===226||a.t.ref===b.t.ref||!valido(a.t)||!valido(b.t))continue
  const iz=brazo(a,b,-1)
  if(!iz)continue
  const de=brazo(a,b,1)
  if(!de)continue
  const w=map.get(b.t.ref),h=+(b.x>=200&&b.x<400)
  P.push({ref:a.t.ref,otra:b.t.ref,A:a.t.raw,B:b.t.raw,x:b.x,humano:h,iz,de,antes:a.g.slice(a.j-iz,a.j).map(t=>t.raw).join(' '),despues:a.g.slice(a.j+1,a.j+de+1).map(t=>t.raw).join(' '),otraPieza:+(a.id[0]!==b.id[0]),sinContacto:+(a.id!==b.id||Math.abs(a.j-b.j)>iz+de),vozA:v?.ventana||'-',vozB:w?.ventana||'-'})
 }
}
const M=[]
for(const humano of [0,1])for(const minimo of [1,2,3])for(const zona of ['todas','distintas','sinVozEnAmbas','dosVoces','conUnaVoz']){
 const L=P.filter(t=>(!humano||t.humano)&&Math.min(t.iz,t.de)>=minimo&&(zona==='todas'||zona==='distintas'&&t.otraPieza||zona==='sinVozEnAmbas'&&t.vozA==='-'&&t.vozB==='-'||zona==='dosVoces'&&t.vozA!=='-'&&t.vozB!=='-'||zona==='conUnaVoz'&&(t.vozA!=='-'||t.vozB!=='-')))
 M.push({humano,minimo,zona,n:L.length,puestos:new Set(L.map(t=>t.ref)).size,paresPiezas:new Set(L.map(t=>[t.ref[0],t.otra[0]].sort().join(''))).size,contextos:new Set(L.map(t=>[t.antes,t.A,t.B,t.despues].join(' '))).size})
}
assert.equal(R.length,257)
tabla('puestos226',R);tabla('canjes226',P.sort((a,b)=>b.iz+b.de-a.iz-a.de));tabla('resumenCanjes',M)

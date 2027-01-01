'use strict'
// B1027–B1028 · node brechas/tramos85.cjs cotejo [--verificar]
const {datos,agrupar,tabla,assert}=require('./marcas85.cjs')
const {capas}=require('../signo028/base.cjs')
const {continuo,sec,pos,clase,es3}=require('./intervalos85.cjs')
const tramos=[],contactos=[],variantes=[],control=[]
const textos=['RRC','T','D1','D2']
// Cortes descriptivos por catálogo. El primer tramo abarca el grupo 10.200 / 205,
// incluso si lleva una tira a su izquierda. Se adjudican solo números explícitos.
// En T y D1 se conserva la casilla dudosa y se informa, nunca se rellena.
for(const c of textos)for(const o of 'HPQ'){
 const id=o+(c==='D2'?'a3':'r3')
 const arr=c==='RRC'?datos.RRC.flat().filter(t=>t.id===id):
 [...agrupar(new Map(capas[c]).get(id),t=>t.g)].map(([g,w])=>({id,g,ref:id+'#'+g,
  a:w.map(t=>String(t.x)),raw:w[0].raw,conf:'-'}))
 const [ini,medio,fin,tope]={H:[29,39,47,52],Q:[17,27,35,40],
  P:['T','D1'].includes(c)?[22,32,40,45]:[22,31,38,43]}[o]
 const bloques=[[ini,medio-1],[medio,fin-1],[fin,tope]]
 const n=[]
 for(const [i,[u,v]] of bloques.entries()){
  const r=arr.filter(t=>t.g>=u&&t.g<=v),b=continuo(r).filter(es3)
  assert.equal(r.length,v-u+1)
  if(i===2)assert.deepEqual(r.slice(-2).map(t=>parseInt(t.a[0],10)),[99,7])
  n.push(b.length)
  tramos.push({c,id,tramo:i+1,inicio:r[0].ref,fin:r.at(-1).ref,grupos:r.length,
   codigos3:b.length,ubicaciones:b.map(pos).join(' '),formas:r.map(t=>t.raw).join(' '),
   dudoso:r.filter(t=>t.a.includes('0')).map(t=>t.ref).join(' ')||'-',
   confianzaBajaCon3:r.filter(t=>+t.conf<3&&t.a.includes('3')).map(t=>t.ref).join(' ')||'-'})
 }
 assert.deepEqual(n,[9,2,o==='Q'?4:3])
}
// Rachas máximas de 2 o más. Una terna cuenta una vez. No enlazar líneas.
for(const c of textos)for(const a of datos[c]){
 const s=continuo(a)
 for(let i=0;i<s.length;i++){
  if(!es3(s[i]))continue
  let j=i+1
  while(j<s.length&&es3(s[j]))j++
  const r=s.slice(i,j)
  if(r.length>=2)contactos.push({c,inicio:pos(s[i]),fin:pos(s[j-1]),n:r.length,formas:sec(r),
   solo3:+r.every(t=>t.f==='3'),union:r.map(clase).join('+'),antes:sec(s.slice(Math.max(0,i-4),i))||'-',
   despues:sec(s.slice(j,j+4))||'-'})
  i=j-1
 }
}
// Repetir el control principal por hueco restringiendo la definición de 003.
// Las demás formas se mantienen visibles o interrumpen el pasaje según la prueba.
const dudosas=new Set(['Hv9-014','Hv9-015','Pv10-026','Pv10-027'])
for(const modo of ['numerico','literal','corteVariante','corteVarianteY120']){
 const a=[]
 for(const L of datos.RRC){
  let s=[]
  function medir(){
   const v=s.map((t,i)=>({...t,i})).filter(t=>modo==='numerico'?!es3(t):t.f!=='3')
   for(let j=4;j<=v.length-4;j++){
    const b=v.slice(j-4,j+4)
    if(new Set(b.map(t=>t.f)).size<3)continue
    a.push({id:b[0].id,k:sec(b),ref:pos(b[3]),n:b[4].i-b[3].i-1})
   }
   s=[]
  }
  for(const t of L){
   if((modo.startsWith('corte')&&t.a.some(x=>/^3[a-zA-Z]+$/.test(x)))||
    (modo.endsWith('120')&&dudosas.has(t.ref)))medir()
   else s.push(...continuo([t]))
  }
  medir()
 }
 let n=0,con=0,dif=0
 for(const [k,L] of agrupar(a,t=>t.k)){
  const w=[...agrupar(L,t=>t.id[0]).values()].filter(v=>v.length===1).flat()
  if(w.length<2)continue
  n++
  if(!w.some(t=>t.n))continue
  con++
  if(new Set(w.map(t=>t.n)).size===1)continue
  dif++
  control.push({modo,bases:k,izquierdas:w.map(t=>t.ref).join(' '),cuentas:w.map(t=>t.n).join(' ')})
 }
 variantes.push({modo,comunes:n,con3:con,distintaCantidad:dif})
}
tabla('tramos85',tramos)
tabla('contactos85',contactos)
tabla('variantes85',variantes)
tabla('control85',control)

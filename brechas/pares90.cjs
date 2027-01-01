'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1069–B1070. Identidad de los flancos con y sin las uniones gráficas.
const objetivo=f=>f==='1'||f==='5'
const literales=new Map(todos.filter(t=>ext(t.o)).map(t=>[t.ref,t.forma]))
const sitios=[],comparaciones=[],resumen=[],contraste=[],control=[]
const marca=(s,i,j)=>s[i].ref===s[j].ref?'.':' '
const literal=(c,t)=>c==='T'?literales.get(t.ref+'.'+t.k)??'?':t.f
function recoger(c){
 const U=[]
 for(const L of datos[c]){
  const s=continuo(L)
  for(const [i,t] of s.entries())if(objetivo(t.f)){
   const forma=literal(c,t)
   if(c==='T')assert.equal(parseInt(forma),+t.f)
   U.push({id:t.id,p:pos(t),x:t.f,forma,s,i,grupo:L.find(u=>u.ref===t.ref).raw})
  }
 }
 return U
}
const lado=(t,d)=>t.s[t.i+d]?.f??'-'
function marco(t,l,r,uniones){
 const {s,i}=t
 let a=''
 for(let j=i-l;j<=i+r;j++){
  if(j>i-l)a+=uniones?marca(s,j-1,j):' '
  a+=j===i?'_':s[j].f
 }
 return a
}
function ancho(a,b,d,u){
 let k=0
 while(true){
  let j=k*d
  if(lado(a,j+d)==='-'||lado(a,j+d)!==lado(b,j+d))return k
  if(u&&marca(a.s,a.i+j,a.i+j+d)!==marca(b.s,b.i+j,b.i+j+d))return k
  k++
 }
}
for(const c of ed){
 const U=recoger(c)
 const con=(t,d)=>lado(t,d)!=='-'
 for(const t of U)if(c==='T'&&t.forma.includes('t')){
  sitios.push({ref:t.p,forma:t.forma,grupo:t.grupo,antes:lado(t,-1),despues:lado(t,1),familia:familia(t.id)})
 }
 for(const a of U.filter(t=>t.x==='1'))for(const b of U.filter(t=>t.x==='5')){
  const baja=c==='T'&&a.forma.includes('t')&&b.forma.includes('t')
  const l=ancho(a,b,-1,false),r=ancho(a,b,1,false)
  if(!(l&&r)&&!baja)continue
  const L=ancho(a,b,-1,true),R=ancho(a,b,1,true)
  const tipo=a.id===b.id?'linea':a.id[0]===b.id[0]?'objeto':familia(a.id)===familia(b.id)?'familia':'externos'
  comparaciones.push({c,uno:a.p,cinco:b.p,forma1:a.forma,forma5:b.forma,bajas:+baja,tipo,iz:l,de:r,izUnida:L,deUnida:R,
   comun:marco(a,l,r,false),corte1:marco(a,l,r,true),corte5:marco(b,l,r,true),
   fueraIz1:lado(a,-l-1),fueraIz5:lado(b,-l-1),fueraDe1:lado(a,r+1),fueraDe5:lado(b,r+1)})
 }
 for(const [l,r] of [[2,2],[1,1],[3,3],[1,3],[3,1]]){
  for(const uniones of [1,0])for(const distintos of [1,0]){
   const A=U.filter(t=>{
    if(!con(t,-l)||!con(t,r))return false
    const v=t.s.slice(t.i-l,t.i+r+1).filter((z,k)=>k!==l).map(z=>z.f)
    return !distintos||new Set(v).size>=Math.min(l+r,3)
   })
   const tot={c,l,r,uniones,distintos,aptos1:A.filter(t=>t.x==='1').length,aptos5:A.filter(t=>t.x==='5').length,
    comunes:0,solo1:0,solo5:0,mixtos:0,otraFamilia:0,cambiosOtra:0,sinFiltroUnico:0,cambiosSinFiltro:0}
   for(const [ctx,v] of agrupar(A,t=>marco(t,l,r,uniones))){
    const obj=new Set(v.map(t=>t.id[0])).size
    if(obj<2)continue
    tot.sinFiltroUnico++
    if(new Set(v.map(t=>t.x)).size>1)tot.cambiosSinFiltro++
    const w=unicos(v)
    if(w.length<2)continue
    const tipo=new Set(w.map(t=>t.x)).size===1?'solo'+w[0].x:'mixtos'
    tot.comunes++;tot[tipo]++;tot.otraFamilia+=+(familias(w)>1)
    if(tipo==='mixtos'&&familias(w)>1)tot.cambiosOtra++
    if(distintos&&((c==='RRC'&&l===2&&r===2&&uniones)||tipo==='mixtos'))contraste.push({c,l,r,uniones,ctx,tipo,familias:familias(w),detalle:unir(w,t=>t.p+'='+t.forma),grupos:unir(w,t=>t.grupo)})
   }
   assert.equal(tot.comunes,tot.solo1+tot.solo5+tot.mixtos)
   resumen.push(tot)
  }
 }
 // Control de oportunidad adicional. Se admiten todos los centros, no solo 1/5.
 for(const unidos of [1,0]){
  const W=[]
  for(const L of datos[c]){
   const s=continuo(L)
   for(let i=2;i<s.length-2;i++){
    if(new Set([s[i-2].f,s[i-1].f,s[i+1].f,s[i+2].f]).size<3)continue
    W.push({id:s[i].id,ctx:marco({i,s},2,2,unidos),f:s[i].f,p:pos(s[i])})
   }
  }
  for(const [ctx,w] of agrupar(W,t=>t.ctx)){
   const v=unicos(w)
   if(v.length<2||!v.some(t=>objetivo(t.f)))continue
   const u=new Set(v.map(t=>t.f))
   control.push({c,unidos,ctx,uno:+u.has('1'),cinco:+u.has('5'),varia:+(u.size>1),otras:[...u].filter(f=>!objetivo(f)).join(' ')||'-',familias:familias(v),detalle:unir(v,t=>t.p+'='+t.f)})
  }
 }
}
tabla('pares90',resumen)
tabla('entornos90',contraste)
tabla('contactos90',comparaciones)
tabla('bajas90',sitios)
tabla('controles90',control)

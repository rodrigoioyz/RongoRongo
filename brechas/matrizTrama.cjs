'use strict'
// B928. Un grupo completo. 0 significa modificador o átomo sin número, no un hueco que unir.
const {tabla,assert}=require('./base.cjs'),{S}=require('./tupu.cjs'),{datos}=require('./cierresIhe.cjs')
const {ed}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs')
function barra(t,c){
 if(c==='RRC'){
  if(!t.xs.includes(1))return ''
  if(/(?:^|\.)1\.hh(?:\.|$)/.test(t.raw))return 'X'
  if(/(?:^|\.)1\.h(?:\.|$)/.test(t.raw))return 'P'
  return 'L'
 }
 const a=t.xs.includes(1),b=t.xs.includes(11)
 return a&&b?'M':a?'L':b?'11':''
}
function par(t,c){
 const xs=t.xs.filter(Boolean),sup=barra(t,c)
 if(xs.length!==2||!xs.includes(6)||!sup)return
 return {orden:xs[0]===6?'MB':'BM',sup,base:+/^(?:0*1\.0*6|0*6\.0*1|0*11\.0*6|0*6\.0*11|1\.h\.6|6\.1\.hh)$/.test(t.raw)}
}
module.exports={barra,par}
if(require.main===module){
 const inventario=[],matriz=[],vistas=[]
 for(const c of ed){
  const por=new Map(datos(c).flatMap(({id,g})=>g.map(t=>[t.ref,id])))
  for(const [linea,L] of S[c])for(const [j,t] of L.entries())if(t.k===1){
   const xs=L.slice(j,j+t.n).map(b=>b.x),q=par({...t,xs},c)
   if(q)inventario.push({c,linea,ref:t.ref,raw:t.raw,...q,voz:por.get(t.ref)||'-'})
  }
  for(const base of [0,1])for(const voz of [0,1]){
   const a=inventario.filter(z=>z.c===c&&(!voz||z.voz!=='-')&&(!base||z.base))
   const n=(o,l)=>a.filter(z=>z.orden===o&&(z.sup==='L')===l).length
   matriz.push({c,base,voz,n:a.length,BM_L:n('BM',true),MB_L:n('MB',true),BM_marcada:n('BM',false),MB_marcada:n('MB',false)})
  }
 }
 const g=datos('RRC').flatMap(x=>x.g),mix=g.filter(t=>t.xs.includes(1)&&t.xs.includes(6)).map(t=>t.ref).concat('Bb5-009','Ev8-003')
 let z=9077
 for(let j=mix.length-1;j>0;j--){z=z*16807%2147483647;let a=z%(j+1);[mix[j],mix[a]]=[mix[a],mix[j]]}
 // Lectura visual independiente de A, sin referencia ni palabras. B se inspeccionó con referencias.
 const lado='DDD?DDD?DIDDDDID D?IDI DADDI A?DD'.replaceAll(' ','')
 assert.equal(lado.length,mix.length)
 const aux={1:'pinza',2:'pinza',4:'dos peines',8:'sin barra clara',12:'pinza y botón',14:'soporte en U',18:'sin barra clara',23:'doble mano',24:'pinza',25:'dientes externos',27:'doble mano',28:'sin barra clara',29:'abajo',30:'eje aguzado'}
 function ficha(panel,i,k,lado,interior,nota){
  const t=g.find(t=>t.ref===k),q=par(t,'RRC')
  vistas.push({panel,i,ref:k,raw:t.raw,lado,interior,nota,par:q?.orden||'-',base:q?.base??'-',git:git(imagen(k))})
 }
 mix.forEach((k,j)=>ficha('A',j+1,k,lado[j],j===9?'X':j===15?'P':[8,18,28].includes(j+1)?'?':'L',aux[j+1]||'-'))
 const resto=g.filter(t=>['P','X'].includes(barra(t,'RRC'))&&!mix.includes(t.ref))
 resto.forEach((t,j)=>ficha('B',j+1,t.ref,'-',[12,22].includes(j+1)?'X':'P',j===8?'cruce basal aislado':'-'))
 assert.equal(vistas.length,59)
 for(const t of vistas.filter(t=>t.base===1))assert.equal(t.lado,t.par==='BM'?'D':'I')
 tabla('inventarioTrama',inventario)
 tabla('matrizTrama',matriz)
 tabla('vistaTrama',vistas)
}

'use strict'
// B900. Separar los espacios de numeración y conservar tanto el literal como la familia.
const {tabla,assert}=require('./base.cjs')
const {S,filas}=require('./tupu.cjs')
const {nombre}=require('./voz062.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const es=t=>t.n===2&&[4,73].includes(t.x)&&[6,64].includes(t.xs[1])
function serie(c){
 return datos(c).map(t=>({...t,L:t.g.filter(es)}))
}
module.exports={es,serie}
if(require.main===module){
 const lista=[],res=[]
 for(const c of ed){
  const voz=new Map(filas.map(t=>[nombre(t.id,c),t.id]))
  assert(voz.size===83,c)
  for(const [id,L] of S[c])for(const [j,t] of L.entries()){
   if(t.k!==1||t.n!==2)continue
   const fin=L[j+1].x
   if(es({...t,xs:[t.x,fin]}))lista.push({c,id,voz:voz.get(id)||'-',ref:t.ref,literal:t.raw,base:t.x,fin})
  }
  assert(serie(c).flatMap(t=>t.L).length===lista.filter(t=>t.c===c&&t.voz!=='-').length,c)
  for(const con of [true,false]){
   const L=lista.filter(t=>t.c===c&&(t.voz!=='-')===con)
   for(const base of [4,73])for(const fin of [6,64]){
    const a=L.filter(t=>t.base===base&&t.fin===fin)
    res.push({c,voz:+con,base,fin,n:a.length,lineas:new Set(a.map(t=>t.id)).size,
     piezas:[...new Set(a.map(t=>t.id[0]))].sort().join(''),formas:[...new Set(a.map(t=>t.literal))].join(' ')})
   }
  }
 }
 tabla('gruposPoste',lista)
 tabla('crucePoste',res)
}

'use strict'
const {assert,comparar,bases,agrupar,conteos}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path')
const {macro,red,media}=require('./transferencia.cjs')
const {cargar}=require('../variantes/trazos.cjs')
const raiz=process.argv[3]
const {todos}=cargar(raiz)
const dim=new Map()
for(const o of 'ABCDEF'){
 const xml=fs.readFileSync(path.join(raiz,o+'.xml'),'utf8')
 for(const [,ref,g] of xml.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
  const d={}
  for(const [,k,z] of g.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
   const w=+z.match(/<width>(.*?)<\/width>/)[1],h=+z.match(/<height>(.*?)<\/height>/)[1]
   assert(w>0&&h>0)
   d[k]=w/h
  }
  dim.set(ref,d)
 }
}
const casos=todos.filter(t=>bases.includes(t.base)&&['','f'].includes(t.suf)).map(t=>({
 ...t,y:+(t.suf==='f'),familia:t.o,clave:t.base+'/'+t.o+'/'+t.simple,...dim.get(t.ref)
}))
const estratos=comparar(casos)
function resumen(grupos){
 const filas=grupos.map(g=>{
  const {base,o,familia,simple}=g[0],nf=g.filter(t=>t.y).length
  const d=k=>{
   const f=v=>media(g.filter(t=>t.y===v).map(t=>Math.log(t[k])))
   return f(1)-f(0)
  }
  return {base,o,familia,simple,n:g.length,nf,b:red(d('b')),f:red(d('f'))}
 })
 const por=k=>macro(filas.map(t=>({...t,valor:t[k]})))
 const b=por('b'),f=por('f')
 const porBase=b.base.map((t,i)=>{
  assert.equal(t.base,f.base[i].base)
  return {base:t.base,estratos:t.estratos,piezas:t.familias,b:red(Math.exp(t.valor)),f:red(Math.exp(f.base[i].valor))}
 })
 return {totales:{...conteos(grupos.flat()),estratos:grupos.length,Barthel:red(Math.exp(b.valor)),Fischer:red(Math.exp(f.valor)),
  ambas_mas_anchas:porBase.filter(t=>t.b>1&&t.f>1).length,ambas_mas_estrechas:porBase.filter(t=>t.b<1&&t.f<1).length},
  porBase,filas}
}
const general=resumen(estratos)
const select=(p)=>resumen(estratos.filter(a=>p(a))).totales
const controles={soloSimples:select(([t])=>t.simple),soloCompuestos:select(([t])=>!t.simple),
 dosDeCada:select(a=>a.filter(t=>t.y).length>=2&&a.filter(t=>!t.y).length>=2),
 sinDa1:resumen(comparar(casos.filter(t=>t.ref!=='Da01-022'))).totales}
console.log(JSON.stringify({...general,controles},null,1))

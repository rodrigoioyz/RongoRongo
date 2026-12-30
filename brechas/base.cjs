'use strict'
const {capas,loc,fmt,assert}=require('../signo028/base.cjs')
const {campos,tsv,fam}=require('../variantes/literal.cjs')
const fs=require('node:fs'),path=require('node:path')
const marcas=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const valid=t=>t&&t.x>0&&t.x!==128&&t.x<999
// El número de campo conserva el origen incluso si se excluyen partes de una línea.
function extraer(registro,criterio){
 const piezas={},tramos=[]
 for(const [id,s] of capas[registro]){
  const o=id[0]
  if(!criterio(o))continue
  const pieza=piezas[o]??={o,f:fam(o),total:0,lineas:0,runs:[]}
  pieza.lineas++
  let a
  for(const t of s){
   if(registro==='T'&&t.k===1&&marcas.has(id+'#'+t.g))a=null
   if(!valid(t)){a=null;continue}
   if(!a){
    a=[]
    const r={o,f:pieza.f,id,a}
    pieza.runs.push(r);tramos.push(r)
   }
   pieza.total++;a.push(t)
  }
 }
 return {piezas,tramos}
}
const T=extraer('T',()=>true)
const externa=extraer('D2',o=>!(o in T.piezas))
const pos=(a,i)=>loc(a[i])
function ventanas(a,n,fn){
 for(let i=0;i+n<=a.length;i++){
  const w=a.slice(i,i+n).map(t=>t.x)
  if(new Set(w).size>=4)fn(w.join('.'),i)
 }
}
function indice(tramos,n){
 const d=new Map()
 for(const r of tramos)ventanas(r.a,n,(k,i)=>{
  if(!d.has(k))d.set(k,[])
  d.get(k).push({r,i})
 })
 return d
}
function guardar(p,contenido){
 const f=path.join(__dirname,p)
 if(process.argv.includes('--verificar')){
  const s=fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n')
  assert(s===contenido,'Salida diferente en '+p)
  console.log('OK',p)
 }else fs.writeFileSync(f,contenido)
}
function tabla(nombre,filas){
 assert(filas.length>0,nombre)
 guardar(nombre+'.tsv',tsv(Object.keys(filas[0]),filas)+'\n')
}
const frac=(x,n)=>n?+(x/n).toFixed(6):'NA'
module.exports={T,extraer,externa,indice,ventanas,loc,fmt,fam,assert,tabla,guardar,frac}

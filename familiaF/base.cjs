'use strict'
const assert=require('node:assert/strict')
const {lineas,campos,todos,agrupar,tabla,unicos,tsv}=require('../variantes/literal.cjs')
const graf=require('../variantes/rasgos.json').general.porBase
const bases=unicos(graf.map(t=>t.base))
assert.equal(bases.length,33)
const barras=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const tramos=[]
for(const {seq} of lineas){
 let a=[]
 const cortar=()=>{if(a.length)tramos.push(a);a=[]}
 for(const v of seq){
  if(!v||v.raw.split(/[.:;']/).some(z=>/^128[A-Za-z]*$/.test(z))){cortar();continue}
  if(v.k===1&&barras.has(v.id+'#'+v.g))cortar()
  const simple=+(v.tam===1), unidad=v.base+'/'+v.o
  const objetivo=bases.includes(v.base)&&(v.suf===''||v.suf==='f')
  a.push({...v,simple,unidad,clave:unidad+'/'+simple,objetivo,y:+(v.suf==='f'),
    sep:v.k===v.tam?'-':v.raw.match(/[.:;']/g)[v.k-1]})
 }
 cortar()
}
for(const [j,a] of tramos.entries())for(const [i,t] of a.entries()){
 const l=a[i-t.k],r=a[i+t.tam-t.k+1]
 if(l)assert.equal(l.k,l.tam)
 if(r)assert.equal(r.k,1)
 Object.assign(t,{j,i,l:l?.base,r:r?.base,completo:+!!(l&&r)})
}
const lista=tramos.flat().filter(t=>t.objetivo)
const comparar=(a,f=t=>t.clave,m=1)=>[...agrupar(a,f).values()].filter(z=>{
 const pos=z.filter(t=>t.y).length
 return pos>=m&&z.length-pos>=m
})
const primaria=comparar(lista.filter(t=>t.completo))
const foco=new Set(primaria.flat().map(t=>t.ref))
const conteos=a=>({n:a.length,f:a.filter(t=>t.y).length,bases:unicos(a.map(t=>t.base)).length,
 piezas:unicos(a.map(t=>t.o)).join(''),familias:unicos(a.map(t=>t.familia)).length})
const mixtas=comparar(lista,t=>t.unidad),sep=comparar(lista)
const todas=todos.filter(t=>bases.includes(t.base))
const filas=bases.map(base=>{
 const a=lista.filter(t=>t.base===base),ot=todas.filter(t=>t.base===base&&t.suf&&t.suf!=='f')
 const p=a.filter(t=>foco.has(t.ref)),g=graf.find(t=>t.base===base)
 return {base,lisa:a.filter(t=>!t.y).length,f:a.filter(t=>t.y).length,
  f_en:conteos(a.filter(t=>t.y)).piezas,mixtas:conteos(mixtas.flat().filter(t=>t.base===base)).piezas,
  misma_union:conteos(sep.flat().filter(t=>t.base===base)).piezas,
  prueba:conteos(p).piezas,familias:conteos(p).familias,lisa_prueba:p.filter(t=>!t.y).length,f_prueba:conteos(p).f,
  otras_con_f:ot.filter(t=>t.suf.includes('f')).length,otras_sin_f:ot.filter(t=>!t.suf.includes('f')).length,
  piezas_B645:g.n,Barthel:g.b,Fischer:g.f}
})
const diagnostico={n_todas:todas.length,otros:tabla(todas.filter(t=>t.suf&&t.suf!=='f'),t=>t.suf),
 exactas_antes_de_cortar:todas.filter(t=>!t.suf||t.suf==='f').length,exactas:conteos(lista),
 por_pieza:{estratos:mixtas.length,...conteos(mixtas.flat())},misma_union:{estratos:sep.length,...conteos(sep.flat())},
 con_vecinos:conteos(lista.filter(t=>t.completo)),prueba:{estratos:primaria.length,...conteos(primaria.flat())},
 sin_prueba:filas.filter(t=>!t.prueba).map(t=>t.base),una_familia:filas.filter(t=>t.familias===1).map(t=>t.base)}
if(require.main===module){
 if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(filas[0]),filas))
 else console.log(JSON.stringify({diagnostico,filas},null,1))
}
module.exports={assert,agrupar,tabla,unicos,tsv,bases,tramos,lista,comparar,primaria,conteos,filas}

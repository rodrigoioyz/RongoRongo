'use strict'
const {tsv,assert,filas,bases}=require('./base.cjs')
const union=require('./contacto.json')[0].porBase
const ind=require('./individual.json')
const borde=require('./borde.json').por
const prueba=require('./transferencia.json').porBase
const cortos=require('./cortos.json').filas
const combinadas=require('./combinadas.json').texto.union.bases
const por=(a,b)=>a.find(t=>t.base===b)
const r=x=>x===undefined?'':+x.toFixed(6)
const datos=filas.map(t=>{
 const base=t.base,d=por(ind.pieza,base),v=por(borde,base),p=por(prueba,base)
 const breves=cortos.filter(x=>x.clase==='exacta'&&x.base===base)
 return {base,lisa:t.lisa,f:t.f,otras_con_f:t.otras_con_f,piezas_que_alternan:t.mixtas,
  piezas_prueba:t.prueba,familias_prueba:t.familias,lisas_prueba:t.lisa_prueba,f_prueba:t.f_prueba,AUC_externa:r(p?.valor),
  piezas_borde:v.piezas.map(x=>x.o).sort().join(''),borde_B:r(v.b),borde_F:r(v.f),
  unidas_f:d.union_f,total_f_mixtas:d.f,unidas_lisas:d.union_lisa,total_lisas_mixtas:d.n-d.f,
  delta_union_pp:r(100*por(union,base).valor),Holm_pieza:r(d.holm),Holm_linea:r(por(ind.linea,base).holm),
  pares_3:breves.length,marcos_3:new Set(breves.map(t=>t.patron)).size,pares_5:0,
  delta_combinadas_pp:r(combinadas.find(t=>t[0]===base)?.[1]*100|| (combinadas.some(t=>t[0]===base)?0:undefined))}
})
const estrictos=require('./paralelos.json').resumen.clases.estricto
assert.equal(estrictos,0)
assert.equal(datos.length,33)
assert.equal(datos.filter(t=>t.AUC_externa!=='').length,29)
assert.equal(datos.filter(t=>t.Holm_pieza<=.05).length,1)
assert.equal(datos.filter(t=>t.delta_combinadas_pp!=='').length,10)
if(require.main===module)console.log(tsv(Object.keys(datos[0]),datos))
module.exports=datos

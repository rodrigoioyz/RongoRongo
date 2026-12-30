'use strict'
const {T,loc,rel,tabla,unicos,escribir}=require('./base.cjs')
// Relación inmediata con 071 dentro de un grupo, conservando las variantes.
// Los grupos de T con letras se separan de la evidencia del índice de Barthel.
const enlaces=T.filter(t=>t.k<t.tam&&rel(t,1).num===71)
const basePorLetra=unicos(enlaces.map(t=>t.base)).map(base=>{
 const total=T.filter(t=>t.base===base),grupo=total.filter(t=>t.suf.includes('f'))
 const con071=enlaces.filter(t=>t.base===base)
 return {base,n:total.length,marcadas:grupo.length,unidas071:con071.length,
  ambas:con071.filter(t=>t.suf.includes('f')).length,
  casos:con071.filter(t=>t.suf.includes('f')).map(t=>loc(t)+' '+t.raw).join(' / ')}
})
const a=basePorLetra.filter(t=>t.ambas)
const posiciones=T.filter(t=>t.num===73&&Array.from({length:t.tam},(_,i)=>rel(t,i-t.k+1)).some(x=>x.num===71))
const n=T.filter(t=>t.num===300&&t.suf.includes('f')).length
escribir({enlaces:enlaces.length,bases:basePorLetra.length,basesConF:basePorLetra.filter(t=>t.marcadas).length,
 ambas:a,casos073con071:posiciones.map(t=>[t.ref,t.raw]),con300f:n},{marcas:basePorLetra})

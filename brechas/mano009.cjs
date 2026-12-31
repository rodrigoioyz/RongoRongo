'use strict'
// B762. node brechas/mano009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {todos,campos,agrupar}=require('../variantes/literal.cjs')
const conjuntos=agrupar(todos,t=>t.id+'#'+t.g)
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const tienePez=t=>conjuntos.get(t.loc)?.some(z=>z.num===700)
const registrar=(t,barrera)=>!t||barrera?'|':t.motivo!=='valido'?'?':tienePez(t)?'700':'-'
const resumen=[],datos=[]
for(const base of [6,9])for(const inv of [false,true]){
 const casos=[]
 for(const [loc,cc] of conjuntos){
  const aa=cc.filter(t=>t.num===base&&t.suf.includes('x')===inv)
  if(!aa.length)continue
  const t=aa[0],a=lineas.get(t.id),i=t.g-1
  const iz=registrar(a[i-1],a[i].marca),de=registrar(a[i+1],a[i+1]?.marca)
  casos.push({loc,pieza:t.o,base,invertido:+inv,cuantos:aa.length,formas:aa.map(t=>t.forma).join(','),
   campo:t.raw,interno:+tienePez(a[i]),iz,de,vecino:+(iz==='700'||de==='700'),dudoso:+[iz,de].includes('?')})
 }
 datos.push(...casos.filter(z=>z.invertido||z.interno||z.vecino))
 for(const zona of ['T','I']){
  const a=casos.filter(t=>zona==='T'||t.pieza==='I')
  const suma=k=>a.reduce((s,t)=>s+t[k],0)
  resumen.push({zona,base,invertido:+inv,campos:a.length,componentes:suma('cuantos'),interno:suma('interno'),
   vecino:suma('vecino'),algunVecinoDudoso:suma('dudoso'),internos:a.filter(t=>t.interno).map(t=>t.loc).join(',')||'-'})
 }
}
assert.deepEqual(datos.filter(t=>t.invertido&&t.interno).map(t=>[t.loc,t.cuantos]).sort(),[['Bv12#27',1],['Ia13#52',2]])
assert.equal(datos.filter(t=>t.base===9&&t.invertido&&t.vecino).length,2)
tabla('mano009',resumen)
tabla('uniones009',datos)

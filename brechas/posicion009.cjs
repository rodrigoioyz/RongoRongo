'use strict'
// B764. node brechas/posicion009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {campos,todos,agrupar}=require('../variantes/literal.cjs')
const set=agrupar(todos.filter(t=>t.o==='I'),t=>t.id+'#'+t.g)
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const pez=g=>+(g?.some(t=>t.num===700)??false)
const filas=[]
for(const [id,g] of set){
 const t=g[0],a=lineas.get(t.id),i=t.g-1
 const iz=a[i].marca?null:set.get(a[i-1]?.loc)
 const de=a[i+1]?.marca?null:set.get(a[i+1]?.loc)
 const ult=g.at(-1)
 if(g.length!==2)continue
 filas.push({id,linea:t.id,iz:iz?.[0].raw||'-',campo:t.raw,de:de?.[0].raw||'-',
  base:t.num,fin:ult.num,x:+ult.suf.includes('x'),iz76:iz?+(iz.at(-1).num===76):'-',
  de76:de?+(de.at(-1).num===76):'-',iz700:pez(iz),de700:pez(de),contacto:+!!(pez(iz)||pez(de))})
}
const a=filas.filter(t=>t.fin===9)
assert.equal(a.length,5)
assert(a.every(t=>t.iz76===1))
assert.equal(new Set(a.map(t=>t.base)).size,5)
const controles=[]
for(const grupo of ['dos','dos_sin_076','dos_sin_076_ni_009_final','final_009','final_006','final_006_sin_076','final_006_sin_076_ni_006_inicial','otras_terminaciones_sin_076_mismas_lineas']){
 const c=filas.filter(t=>t.iz76!=='-'&&({
  dos:true,dos_sin_076:t.fin!==76&&t.base!==76,dos_sin_076_ni_009_final:t.fin!==76&&t.base!==76&&t.fin!==9,
  final_009:t.fin===9,final_006:t.fin===6,final_006_sin_076:t.fin===6&&t.base!==76,
  final_006_sin_076_ni_006_inicial:t.fin===6&&![6,76].includes(t.base),
  otras_terminaciones_sin_076_mismas_lineas:t.fin!==76&&t.base!==76&&t.fin!==9&&a.some(u=>u.linea===t.linea)
 })[grupo])
 controles.push({grupo,conIzLegible:c.length,iz76:c.filter(t=>t.iz76).length,
  iz76con700:c.filter(t=>t.iz76&&t.iz700).length,contacto700:c.filter(t=>t.contacto).length})
}
const pares=[]
for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
 const p=[a[j],a[i]]
 const mantiene=k=>+a.filter(t=>t.x).every(t=>p.some(v=>v[k]===t[k]))
 pares.push({primera:p[0].id,segunda:p[1].id,ambas700:+p.every(t=>t.contacto),
  ladosOpuestos:+(p.some(t=>t.iz700)&&p.some(t=>t.de700)),fijaI13:+p.some(t=>t.id==='Ia13#2'),
  fijaLineas:mantiene('linea'),fijaBases:mantiene('base'),ambosVecinos:+p.every(t=>t.de!=='-'),
  observado:+p.every(t=>t.x)})
}
assert.equal(pares.filter(t=>t.ambas700).length,3)
assert.equal(pares.filter(t=>t.fijaLineas&&t.ambas700).length,2)
assert.equal(pares.filter(t=>t.fijaBases).length,1)
tabla('posicion009',a)
tabla('otrasPosiciones009',controles)
tabla('permutaciones009',pares)
tabla('despuesPez009',filas.filter(t=>t.iz76===1&&t.iz700))
tabla('posicion006',filas.filter(t=>t.fin===6))
const finalistas=agrupar(filas.filter(t=>t.iz76!=='-'&&t.fin!==76&&t.base!==76),t=>t.fin)
const conteo=Array.from(finalistas,([fin,c])=>({fin,casos:c.length,iz76:c.filter(t=>t.iz76).length,ejemplos:c.map(t=>t.id).join(',')}))
tabla('otrosFinales009',conteo.sort((a,b)=>b.casos-a.casos||a.fin-b.fin))

'use strict'
// B784. node brechas/cuerpo230.cjs cotejo [--verificar]
const {val,m,simple,tabla,assert}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
// Correspondencias propuestas manualmente por el entorno. '-' no adjudica equivalencia.
// La tercera columna conserva BAJO SU PROPIO NOMBRE el número impreso de Barthel en el paralelo.
const marcas={
 'Ar3-059':['Aa3#58','entre dos 605'],
 'Ba3-011':['Br3#11','antes de 16'],
 'Ba3-013':['Br3#13','despues de 16'],
 'Hv3-001':['Hv3#1','inicio ante 260 280'],
 'Hv8-041':['Hv8#42','450 / 381 30'],
 'Hv9-052':['Hv9#52','11.10 / grupo con dos 711 y 34'],
 'Ia3-122':['Ia09#124','670 / 383.76, ver B782'],
 'Ma3-015':['-','M fuera de T'],
 'Ma3-017':['-','M fuera de T'],
 'Pr11-018':['Pr11#15','doble 67 / 67 14','300'],
 'Pv10-008':['Pv10#8','450 / 381 30, confianza baja'],
 'Pv10-056':['Pv10#56','11.10 / fin, dudoso'],
 'Pv5-006':['Pv5#6','entre dos 431'],
 'Qv2-007':['Qv2#7','doble 67 / 67 14','306'],
 'Qv5-033':['Qv5#32','8 dos lugares antes, 260 280 despues'],
 'Sr1-003':['-','fragmento sin ancla segura'],
 'Sr3-048':['Sb3#46','730.55 dos lugares antes, fin dudoso']
}
const humanos=simple.filter(x=>x.base==='230')
assert.deepEqual(humanos.map(r=>r.grupo),Object.keys(marcas).sort())
const filas=humanos.map(({grupo:k})=>{
 const [loc,motivo,impreso='-']=marcas[k], [l,g]=loc.split('#')
 if(loc!=='-')assert(t.has(loc),loc)
 const u=d=>t.get(l+'#'+(+g+d))||'-'
 const ventana=f=>[-2,-1,0,1,2].map(f).join(' ')
 return {RRC:k,conf:m[k].confidence??'NA',figura:val(k),entorno:ventana(d=>val(k,d)),
  T:loc,codigo:u(0),ventanaT:ventana(u),impreso65:impreso,motivo}
})
tabla('cuerpo230',filas)

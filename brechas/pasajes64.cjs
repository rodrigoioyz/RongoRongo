'use strict'
// B792. node brechas/pasajes64.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {capas}=require('../signo028/base.cjs')
const {keys,val,m}=require('./basesAccion.cjs')
const pasaje=(k,d,n)=>Array.from({length:n},(_,i)=>val(k,i+d)).join(' ')
const centro=keys.filter(k=>pasaje(k,1,5)==='44 4 49 4 44')
const oculto=keys.filter(k=>val(k,-1)==='9'&&pasaje(k,1,2)==='7 95')
assert.deepEqual(centro,['Hr5-010','Pr4-052'])
assert.deepEqual(oculto,['Pr7-057','Qr8-002'])
for(const k of centro)assert.equal(pasaje(k,0,7),'4.6 44 4 49 4 44 4.6')
for(const k of oculto)assert.equal(pasaje(k,-1,4),'9 5.6 7 95')
assert.equal(pasaje('Qr5-001',0,6),'4.6 44 49 4 44 4.6')
// Coordenadas y perfiles anotados a mano. No se inferirán por el número de grupo.
const mapa=[
 ['apertura','Pr4-052','Pr4#60','Pa4#52','abanico'],
 ['apertura','Hr5-010','Hr5#10','Ha5#10','horquilla'],
 ['cierre','Pr4-058','Pr4#66','Pa4#58','horquilla'],
 ['cierre','Hr5-016','Hr5#16','Ha5#16','horquilla'],
 ['ante7','Pr7-057','Pr7#58','Pa7#56','horquilla'],
 ['ante7','Qr8-002','Qr8#2','Qa8#2','abanico'],
 ['control','Gr2-024','Gr2#24','Ga2#24','abanico'],
 ['control','Kr3-012','Kr3#12','Ka3#12','horquilla']]
function campo(c,pos){
 const [id,g]=pos.split('#'),a=capas[c].find(r=>r[0]===id)[1].filter(t=>t.g===+g)
 assert.equal(a.length,2)
 assert([6,64].includes(a[1].x))
 return {raw:a[0].raw,mano:a[1].x}
}
const tabla8=mapa.map(([serie,k,t,d,perfil])=>{
 const a=campo('T',t),b=campo('D2',d)
 assert.equal(k[0],t[0]);assert.equal(k[0],d[0])
 return {serie,calco:k,rrc:val(k),conf:m[k].confidence??'NA',perfilManual:perfil,T:t,formaT:a.raw,
  D2:d,formaD2:b.raw,acuerdoNumerico:+(a.mano===b.mano),alrededorRRC:pasaje(k,-1,4)}
})
tabla('pasajes64',tabla8)

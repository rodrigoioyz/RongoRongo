'use strict'
// B775. node brechas/union69.cjs cotejo [--verificar]
const {T,tabla}=require('./base.cjs')
const {explorar}=require('./huecos69.cjs')
const {grupos}=require('./reservaRRC.cjs')
const filas=[],resumen=[]
function enlace(x){
 if(x.gap.length===0)return x.iz.split('.')[0]===x.de.split('.')[0]?'vacioUnido':'vacioSeparado'
 const t=x.gap[0]
 return t.n===1?'suelto':t.k===1?'inicio':t.k===t.n?'final':'interior'
}
for(const [capa,tramos] of [['T',T.tramos],['RRC',grupos('numerico')]]){
 const candidatos=explorar(tramos,2,false,true)
 for(const signo of [6,9]){
  for(const g of candidatos){
   const a=g.unicos
   if(!a.some(r=>r.nums.includes(signo)))continue
   if(!a.every(r=>r.nums.length===0||r.nums.length===1&&r.nums[0]===signo))continue
   const con=a.filter(r=>r.gap.length),sin=a.filter(r=>!r.gap.length)
   const tipo=new Set(con.map(enlace)),suelto=con.some(r=>enlace(r)==='suelto')
   const uso=suelto?(tipo.size===1?'soloSuelto':'ambos'):'soloUnido'
   filas.push({capa,signo,marco:g.clave,uso,ausencia:+!!sin.length,
    cambioUnion:+(tipo.size>1),sitios:a.map(t=>t.iz+'_'+t.de+'='+enlace(t)).join(' '),
    muestra:a.map(t=>t.texto).join(' / ')})
  }
  for(const uso of ['soloUnido','soloSuelto','ambos']){
   const lista=filas.filter(t=>t.capa===capa&&t.signo===signo&&t.uso===uso)
   resumen.push({capa,signo,uso,marcos:lista.length,vacio:lista.filter(t=>t.ausencia).length,
    cambioUnion:lista.filter(t=>t.cambioUnion).length})
  }
 }
}
tabla('union69',resumen)
tabla('union69detalle',filas)

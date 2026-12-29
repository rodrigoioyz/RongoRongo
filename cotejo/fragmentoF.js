'use strict'
const {matrices}=require('./tramo450'),{salida}=require('./base')
const {filas,subconjunto,cuenta,tabla}=require('./cruceCabeza')
const original=matrices.map(m=>m.find(l=>l[0]==='Fa2')?.[1]??null)
const d=matrices[2]
function prueba(nombre,antes,cabeza){
 const m=d.map(([id,g])=>id!=='Fa2'?[id,g]:[id,g.map((t,i)=>i===2?antes:i===3?[cabeza]:t)])
 const l=filas(m),u=subconjunto(l,'X'),t=tabla(l,'X')
 return {nombre,antes,cabeza,despues670o671:cuenta(u.filter(r=>r.B)),
   sin003:t['01'],con003:t['11'],total:cuenta(u)}
}
const escenarios=[
 prueba('digital',[52,677],99),
 prueba('solo_G4_sin_identificar',[52,677],0),
 prueba('solo_cabeza',[52,677],522),
 prueba('solo_antecedente',[670],99),
 prueba('ambos_Barthel',[670],522),
 prueba('con_052',[52,670],522)
]
// Anular las dos identificaciones dudosas tambien impide usarlas como vecinas.
const sinDudas=d.map(([id,g])=>id!=='Fa2'?[id,g]:[id,g.map((a,i)=>i===1||i===3?[0]:a)])
const sinFa2=filas(d.filter(([id])=>id!=='Fa2'))
const mascara=l=>({uno:tabla(l,'X'),dos:tabla(l,'A'),figuras:cuenta(l)})
salida('fragmentoF',{original,escenarios,ambasEnBlanco:mascara(filas(sinDudas)),sinFa2:mascara(sinFa2)})

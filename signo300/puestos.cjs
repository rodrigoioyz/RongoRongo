'use strict'
const {T,loc,campo,rel,pd,intervalos,tabla,fuera,escribir}=require('./base.cjs')
const serie=T.filter(t=>t.o==='I'&&(t.num===71&&t.k>1&&t.k===t.tam||t.num===300||t.forma==='073f'))
const filas=serie.filter((t,i)=>serie.findIndex(u=>loc(u)===loc(t))===i).map(t=>{
 const i=intervalos.find(u=>u.grupos.some(a=>loc(a)===loc(t)))
 const pos=i?i.grupos.findIndex(a=>loc(a)===loc(t))+1:0
 const raw=n=>campo.get(pd(t,n))?.txt??''
 const sig=campo.get(pd(t,1))
 const corte=!sig?'linea':sig.marca?'barra':sig.motivo!=='valido'?'incierto':
  /\D076[a-zA-Z]*$/.test(sig.txt)?'inicio':'otro'
 return {ref:loc(t),anterior:raw(-1),forma:t.raw,siguiente:raw(1),corte,
  tipo:fuera(t)?'foco':t.num===71?'fin071':t.num===300?'300':'073f',
  puesto:pos||null,total:i?.n,limite:i?.limite,enFinal:i?+(pos===i.grupos.length):null,grupo:i?.texto}
})
const balance=['fin071','300','073f','foco'].map(tipo=>{
 const a=filas.filter(t=>t.tipo===tipo),b=a.filter(t=>t.puesto)
 return {tipo,n:a.length,conIntervalo:b.length,finales:b.filter(t=>t.enFinal).length,
  enTrios:b.filter(t=>t.total==='3').map(t=>t.ref+'@'+t.puesto),cortes:tabla(a,t=>t.corte)}
})
escribir({balance},{puestos:filas})

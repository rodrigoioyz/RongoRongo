'use strict'
const {clases,sitios,guardar}=require('./base.cjs')
const filas=[],resumen=[],marcas=[],formas=[]
for(const c of clases){
 const casos=[]
 for(const {id,a,i,t,v,ref,tramo} of sitios(c)){
  const cont=d=>a[i+d]?.f??'FIN'
  if(t.x===95){
   const tipo=v(-1)===28?'directo':v(-1)===27&&v(-2)===28?'con027':'resto'
   let uno='no',union='-',d=1
   for(;d<=4;d++){
    if(!v(d)){uno='?';break}
    if(v(d)===1){uno=d===1?'inmediato':'2–4';union=a[i+d].n===1?'solo':'ligado';break}
   }
   filas.push({c,ref,tipo,antes:tramo(-4,-1),desde095:tramo(0,6),primero:uno,distancia:d<=4&&v(d)===1?d:'',union})
   if(tipo==='directo'&&'AQ'.includes(id[0]))casos.push([v(2),v(3),v(4)])
  }
  if(c==='T'){
   const salida=(regla,d)=>marcas.push({regla,ref,desde:tramo(0,5),resultado:cont(d)})
   if(t.f==='028x')salida('028x',v(1)===95?2:v(1)===27&&v(2)===95?3:1)
   if(t.f==='095j')salida('095j',1)
   if(t.x===28&&v(1)===95)salida('028–095',2)
   if(t.x===28&&v(1)===27&&v(2)===95)salida('028–027–095',3)
   if(t.f==='028x'&&cont(1)==='095j')salida('028x–095j',2)
   if(id[0]==='Q'&&t.x===95)salida('Q con 095',1)
   if(id[0]==='Q'&&t.x===28)salida('Q con 028',v(1)===95?2:v(1)===27&&v(2)===95?3:1)
  }
  if(t.x===73&&(v(1)===1||c==='T'&&['073f','073af'].includes(t.f))){
   formas.push({c,ref,forma:t.f,antes:tramo(-5,-1),tras:cont(1),union:t.k<t.n?'unido':'fin de grupo',entorno:tramo(0,4)})
  }
 }
 const comunes=[...new Set(casos[0].filter(x=>x&&casos.every(y=>y.includes(x))))]
 for(const tipo of ['directo','con027','resto']){
  const ff=filas.filter(f=>f.c===c&&f.tipo===tipo)
  const n=x=>ff.filter(f=>f.primero===x).length
  resumen.push({c,tipo,n:ff.length,inmediato:n('inmediato'),d2a4:n('2–4'),
   suelto:ff.filter(f=>f.primero==='2–4'&&f.union==='solo').length,no:n('no'),indeterminado:n('?'),
   comunesAQ:tipo==='directo'?comunes.join(','):''})
 }
}
guardar('primero',filas)
guardar('resumen001',resumen)
guardar('marcas',marcas)
guardar('tras073',formas)

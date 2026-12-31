'use strict'
// B815. Comparar pares de signos simples a distancia dos. Ab7 se excluye por diseño.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const candidatos=[],resumen=[],comparten=[]
for(const {nombre,id,x,y,c} of corpus()){
 if(id==='Ab7')continue
 const n=y.length
 const voz=y.flatMap((s,j)=>s.includes(176)&&y[j+2]?.includes(176)?[j]:[])
 for(let i=0;i+2<x.length;i++){
  const a=x[i],b=x[i+1],d=x[i+2]
  if(a.length!==1||d.length!==1||!a[0]||a[0]!==d[0]||b.includes(0))continue
  const p=Math.floor((i+.5)*n/x.length)
  const par=voz.filter(j=>Math.abs(j-p)<=1)
  candidatos.push({c,id,ref:nombre+'#'+(i+1),borde:a[0],interior:b.join('.'),w:p+1,
   voz:voz.map(j=>j+1).join(',')||'-',exacto:+voz.includes(p),cerca:+!!par.length,mismaLinea:+!!voz.length})
  for(const j of par)comparten.push({c,id,ref:nombre+'#'+(i+1),borde:a[0],interior:b.join('.'),
   w:j+1,desvio:j-p,primera:y[j].join('.'),medio:y[j+1].join('.'),ultima:y[j+2].join('.')})
 }
}
for(const c of ['D1','D2'])for(const muestra of ['todo','C','fueraC','lineasCon4'])for(const tipo of ['4','50','otros']){
 const lineas=new Set(candidatos.filter(t=>t.c===c&&t.borde===4).map(t=>t.id))
 const a=candidatos.filter(t=>t.c===c&&(tipo==='otros'?![4,50].includes(t.borde):String(t.borde)===tipo)&&
  (muestra==='todo'||(muestra==='lineasCon4'?lineas.has(t.id):muestra==='C'?t.id[0]==='C':t.id[0]!=='C')))
 resumen.push({c,muestra,tipo,n:a.length,lineas:new Set(a.map(t=>t.id)).size,exactos:a.filter(t=>t.exacto).length,
  cerca:a.filter(t=>t.cerca).length,lineasCerca:new Set(a.filter(t=>t.cerca).map(t=>t.id)).size,
  enLinea:a.filter(t=>t.mismaLinea).length,aciertos:a.filter(t=>t.cerca).map(t=>t.ref).join(',')||'-'})
}
assert(candidatos.every(t=>t.id!=='Ab7'))
tabla('paresHuki',resumen)
tabla('repeticionHuki',candidatos)
tabla('coincidenHuki',comparten)

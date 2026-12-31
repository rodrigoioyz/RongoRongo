'use strict'
// B786. node brechas/formasMano.cjs cotejo [--verificar]
const {val,m,tabla,assert}=require('./basesAccion.cjs')
const {lineas,agrupar,campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
const filas=[]
for(const {id,seq} of lineas)for(const [i,x] of seq.entries()){
 if(!x||x.k!==1)continue
 let b=x.num-x.num%10,h=x.num%10
 if(x.num===27){
  b=27
  h=x.tam===1?0:x.tam===2&&seq[i+1].num===6?6:-1
 }else if(![200,230,300,330,400,600].includes(b)||h>6||x.tam!==1)continue
 if(h<0)continue
 const l=seq[i-1],r=seq[i+x.tam]
 filas.push({base:b,fin:h,T:id+'#'+x.g,forma:x.raw,iz:l?.raw||'-',der:r?.raw||'-',
  ultimo:l?.base||'-',primero:r?.base||'-',familia:x.familia})
}
const grupos=agrupar(filas.filter(x=>x.ultimo!=='-'&&x.primero!=='-'),x=>[x.base,x.ultimo,x.primero].join('/'))
const pares=[]
for(const [marco,a] of grupos)if(a.some(x=>x.fin===6)&&a.some(x=>x.fin!==6)){
 for(const x of a)pares.push({marco,...x})
}
tabla('formasMano',filas)
tabla('intercambioMano',pares)
// Cruces manuales con los cuadros impresos y los dibujos. Incluye dos controles fuera del filtro.
const cruce=[
 [66,'Pv4#24','Pv4-023','606s'],[66,'Hv2#12','Hv2-012','600'],
 [67,'Pv6#55','Pv6-054','206'],[67,'Hv5#3','Hv5-003','204'],
 [67,'Pv5#29','Pv5-028','206'],[67,'Hv3#23','Hv3-023','204'],[67,'Qv6#15','Qv6-014','304'],
 [67,'Pv6#30','Pv6-029','204s'],[67,'Hv4#30','Hv4-030','204']
]
tabla('controlDedos',cruce.map(([pagina,loc,k,impreso])=>{
 assert(t.has(loc)&&m[k])
 return {pagina,centroImpreso:impreso,T:loc,campo:t.get(loc),RRC:k,forma:val(k),
  conf:m[k].confidence??'NA',iz:val(k,-1),der:val(k,1),
  seleccionado:+pares.some(x=>x.T===loc)}
}))

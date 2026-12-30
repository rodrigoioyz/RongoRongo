'use strict'
const {T,loc,rel,pd,claves,D1,D2,escribir,tabla}=require('./base.cjs')
const num=t=>t.raw.match(/\d+/g).map(Number)
const texto=g=>g.map(t=>t.raw).join(' – ')
const aBase=[200,220,300,320]
const ventanas=[]
// A.C - M - B.C. Conservar el mismo apéndice, sin imponer M ni el objeto.
for(const t of T.filter(t=>t.k===1&&t.tam===2&&aBase.includes(t.num))){
 const m=claves.get(pd(t,1)),u=claves.get(pd(t,2))
 if(!m||!u||u.j!==t.j||u.tam!==2||!aBase.includes(u.num)||num(t)[1]!==num(u)[1])continue
 ventanas.push({ref:loc(m),centro:m.raw,apendice:num(t)[1],contexto:texto([t,m,u]),sigue:rel(u,2)?.raw})
}
// Buscar en T todos los siguientes de 028.095, permitiendo un grupo independiente a cada lado.
// Segundo control, grupo de dos componentes terminado en 306 seguido por 431, 200 y 276.
const sitios=[]
function cotejar(tipo,t,g,centro){
 const pauta=g.map(v=>num(v).join('.'))
 const hallar=m=>m.filter(([id])=>id[0]===t.o).flatMap(([id,r])=>r.flatMap((h,i)=>
   pauta.every((x,j)=>r[i+j]?.map(Math.abs).join('.')===x)?[id+'#'+(i+1+centro)]:[]))
 sitios.push({tipo,ref:loc(t),centro:t.raw,previo:rel(g[0],-1)?.raw,texto:texto(g),
  siguiente:rel(g.at(-1),g.at(-1).tam)?.raw,D1:hallar(D1).join('/'),D2:hallar(D2).join('/')})
}
for(const t of T.filter(t=>t.k===1)){
 const h=k=>claves.get(pd(t,k))
 if(h(-1)?.j===t.j&&num(h(-1)).join('.')==='28.95'&&h(1)?.j===t.j)
  cotejar('028.095',t,[h(-1),t,h(1)],1)
 if(h(3)?.j===t.j&&t.tam===2&&num(t)[1]===306&&[1,2,3].map(k=>num(h(k)).join('.')).join('/')==='431/200/276')
  cotejar('306',t,[t,h(1),h(2),h(3)],0)
 if(h(-1)?.j===t.j&&h(2)?.j===t.j&&num(h(-1)).join('.')==='300.77'&&h(1).tam===2&&
   [300,320].includes(h(1).num)&&num(h(1))[1]===77&&num(h(2)).join('.')==='1')
  cotejar('077',t,[h(-1),t,h(1),h(2)],1)
}
escribir({ventanas,porTipo:tabla(sitios,t=>t.tipo),sitios},{externos:sitios})

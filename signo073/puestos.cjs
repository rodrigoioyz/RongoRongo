'use strict'
const {campos}=require('../variantes/literal.cjs')
const {tramos,agrupar,tabla,assert,tsv,centros}=require('./alinear.cjs')
const mapa=new Map(campos.map(v=>[v.loc,v]))
const objetivo=new Map(centros.filter(v=>v.t.o==='I').map(v=>[v.t.id+'#'+v.t.g,v.clase]))
const trozos=[]
for(const sec of tramos.filter(s=>s[0].o==='I')){
 const grupos=[...agrupar(sec,t=>t.g).values()]
 for(const [i,g] of grupos.entries()){
  if(g.length<2||g.at(-1).num!==76)continue
  const a=g[0],items=[g]
  let final=''
  for(let j=i+1;j<grupos.length;j++){
   const h=grupos[j]
   if(h.some(t=>t.num===76)){
    if(h.length>=2&&h.at(-1).num===76)final='076'
    break
   }
   items.push(h)
  }
  const u=items.at(-1)[0]
  if(!final&&mapa.get(u.id+'#'+(u.g+1))?.marca)final='barra'
  if(!final)continue
  const claves=items.map(h=>h[0].id+'#'+h[0].g)
  const puestos=claves.map((n,j)=>objetivo.has(n)?objetivo.get(n)+j:'').filter(Boolean)
  const txt=items.map(t=>t[0].raw)
  trozos.push({inicio:claves[0],fin:claves.at(-1),limite:final,n:items.length,puestos:puestos.join('/'),
   texto:txt.join('-'),cabecera:txt[0],cierre:txt.at(-1),contiene073:+!!puestos.length})
 }
}
const trios=trozos.filter(t=>t.n===3),candidatos=trozos.filter(t=>t.contiene073)
const siguientes=[]
for(const sec of tramos.filter(s=>s[0].o==='I'))for(const [i,t] of sec.entries()){
 if(![631,639].includes(t.num))continue
 siguientes.push({ref:t.ref,previo:sec[i-1]?.forma,forma:t.forma,sigue:sec[i+1]?.raw})
}
const principal={todos:tabla(trozos,t=>t.limite),trios:tabla(trios,t=>t.limite),candidatos,
 con073:tabla(trios.filter(t=>t.contiene073),t=>t.puestos),siguientes}
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(trozos[0]),trozos))
else console.log(JSON.stringify(principal,null,1))

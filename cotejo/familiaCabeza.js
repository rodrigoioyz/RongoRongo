'use strict'
const {matrices}=require('./tramo450'),{filas,subconjunto,tabla,cuenta}=require('./cruceCabeza')
const {evaluar}=require('./reservaCabeza'),{salida}=require('./base')
const unido=t=>/^[ACHPQ]/.test(t.id)
const objetivo=t=>/^(?:Ab[35]|Cb(?:10|11|12)|[HPQ][ra]3)$/.test(t.id)
function medir(m){
 const l=filas(m),z=subconjunto(l,'A')
 const bloque=z.map(t=>unido(t)?{...t,f:'ACHPQ'}:t)
 function fuera(e){
  const a=subconjunto(e,'X').filter(t=>t.X&&t.B)
  return {dos:tabla(e,'A'),uno:tabla(e,'X'),inmediatos:a.map(t=>[t.id,t.G,t.v,t.a]),
   resto:cuenta(e.filter(t=>t.claro&&t.B===1))}
 }
 const ambos=e=>({fig:evaluar(e.filter(t=>t.fig),true),todo:evaluar(e,true)})
 return {unido:ambos(bloque),sinPiezas:fuera(l.filter(t=>!unido(t))),sinLineas:fuera(l.filter(t=>!objetivo(t))),
 sinCb8Tampoco:fuera(l.filter(t=>!objetivo(t)&&t.id!=='Cb8'))}
}
function cb11(m,cambio){
 const mod=m.map(([id,g])=>{
  if(id!=='Cb11')return [id,g]
  const k=g.findIndex((t,i)=>t.join()==='40'&&g[i+1]?.join()==='522'&&g[i-1]?.join()==='401')
  if(k<0)throw Error('Comprobar Cb11')
  return [id,g.slice(0,k).concat(cambio,g.slice(k+1))]
 })
 const l=filas(mod)
 return {cambio,uno:tabla(l,'X'),dos:tabla(l,'A'),
  fila:l.filter(t=>t.id==='Cb11'&&t.fig).map(t=>[t.G,t.u,t.v,t.a])}
}
salida('familiaCabeza',{datos:matrices.map(m=>({...medir(m),cb11:[[[40]],[[3],[40]],[[3,40]]].map(v=>cb11(m,v))}))})

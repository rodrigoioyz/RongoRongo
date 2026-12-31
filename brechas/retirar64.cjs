'use strict'
// B794. node brechas/retirar64.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {agrupar}=require('../variantes/literal.cjs')
const {compuestos}=require('./cuerpos64.cjs')
const {inventario,comparar,suma,red,hetero}=require('./alternancias64.cjs')
const prop=a=>a.filter(x=>x.mano===64).length/a.length
const media=(a,f)=>a.length?red(suma(a,f)/a.length):'NA'
const celdas=[],resumen=[],ejemplos=[],control=[]
for(const capa of ['T','D1','D2']){
 const todos=compuestos(capa),v=inventario(capa),marcos=comparar(v,2)
 const mapa=new Map(todos.map(t=>[t.pos,t]))
 for(const clave of capa==='T'?['base','literal']:['base']){
  for(const filtro of capa==='T'?['todo','sinXni073']:['todo']){
   const acepta=x=>filtro==='todo'||!x.x&&!x.base.split('.').includes('073')
   const a=todos.filter(acepta)
   const pred=[]
   for(const x of a){
    // Los paralelos de la propia familia no participan en ninguno de los dos controles.
    const otros=a.filter(t=>t.f!==x.f)
    const iguales=otros.filter(t=>t[clave]===x[clave])
    if(!iguales.length)continue
    const puesto=otros.filter(t=>t.puesto===x.puesto)
    assert(iguales.every(t=>puesto.includes(t)))
    const p=prop(iguales),q=prop(puesto),y=+(x.mano===64)
    const acierto=z=>z===0.5?0.5:+((z>0.5)===!!y)
    pred.push({capa,clave,filtro,pos:x.pos,f:x.f,tipo:x[clave],mano:x.mano,
     n:iguales.length,familias:agrupar(iguales,t=>t.f).size,p,q,correcto:acierto(p),referencia:acierto(q),
     error:(p-y)**2,control:(q-y)**2})
   }
   ejemplos.push(...pred.map(t=>({...t,p:red(t.p),q:red(t.q),error:red(t.error),control:red(t.control)})))
   for(const grupo of ['todo','sin004','sin004ni001','dosFamilias','porTipo']){
    const b=pred.filter(x=>grupo==='todo'||grupo==='porTipo'||(grupo==='dosFamilias'?x.familias>=2:
      !x.tipo.startsWith('004')&&(grupo==='sin004'||!x.tipo.startsWith('001'))))
    const grupos=agrupar(b,x=>x.tipo)
    const val=k=>grupo==='porTipo'?media([...grupos.values()],g=>suma(g,t=>t[k])/g.length):media(b,t=>t[k])
    resumen.push({capa,clave,filtro,grupo,candidatos:a.length,evaluados:b.length,tipos:grupos.size,
     empates:b.filter(x=>x.p===0.5).length,acierto:val('correcto'),porPuesto:val('referencia'),
     brier:val('error'),brierPuesto:val('control')})
   }
  }
 }
 // Conjunto de marcos fijo. Retener el mismo objeto y el mismo cuerpo.
 for(const retiro of ['ninguno','sitio','linea']){
  const filas=[]
  for(const r of marcos){
   const g=r.lugares.split(' ').map(s=>mapa.get(s.split('=')[0]))
   const disponibles=g.map(x=>x?todos.filter(y=>y.o===x.o&&y.base===x.base&&
    (retiro==='ninguno'||(retiro==='sitio'?y.pos!==x.pos:y.id!==x.id))):[])
   const ok=disponibles.every(z=>z.length>0)
   const p=ok?hetero(disponibles,prop):null
   filas.push({capa,retiro,marco:r.marco,previo:r.anterior,vecino:r.vecinoMano,mixto:r.mixto,
    sitios:r.lugares,grupos:g.map(x=>x?.base??'-').join(' '),apoyos:disponibles.map(z=>z.length).join(' '),
    completos:+ok,ePuesto:r.e2,eGrupo:p})
  }
  celdas.push(...filas.map(x=>({...x,ePuesto:red(x.ePuesto),eGrupo:x.completos?red(x.eGrupo):'NA'})))
  for(const filtro of ['todo','sinPrevios','sinPreviosNiManos']){
   const a=filas.filter(x=>filtro==='todo'||!x.previo&&(filtro==='sinPrevios'||!x.vecino))
   const b=a.filter(x=>x.completos)
   control.push({capa,retiro,filtro,total:a.length,evaluables:b.length,mixtos:suma(b,x=>x.mixto),
    porPuesto:b.length?red(suma(b,x=>x.ePuesto)):'NA',porCuerpo:b.length?red(suma(b,x=>x.eGrupo)):'NA'})
  }
 }
}
tabla('retirar64',ejemplos)
tabla('prediccion64',resumen)
tabla('apoyos64',celdas)
tabla('control64',control)

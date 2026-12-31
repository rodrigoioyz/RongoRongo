'use strict'
// B806. Vecinos completos. El símbolo '|' conserva los límites entre posiciones.
const {grupos,es,unir,ediciones}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const {agrupar}=require('../variantes/literal.cjs')
const res=[],casos=[],pares=[]
for(const c of ediciones){
 for(const modo of ['centro','doble'])for(const radio of [2,1]){
  const a=[]
  for(const b of grupos(c))for(const [i,z] of b.entries()){
   const t=modo==='centro'?i:i-1
   if(!es(z)||t<radio||i+radio>=b.length)continue
   const izq=unir(b.slice(t-radio,t)),der=unir(b.slice(i+1,i+1+radio))
   const base=modo==='doble'?b[i-1]:null
   const resto=base?base.v.slice(1).join('.'):'-'
   const contexto=izq+'|'+resto+'|'+der
   a.push({c,modo,radio,ref:z.ref,f:z.f,izq,primero:base?.x??'-',resto:resto||'-',
    previo:b[i-1].raw,centro:z.raw,x:z.x,der,contexto})
  }
  for(const [ctx,w] of agrupar(a,t=>t.contexto)){
   if(w.length>1)casos.push(...w)
   for(const [j,u] of w.entries())for(const v of w.slice(j+1)){
    if(modo==='doble'&&u.primero===v.primero)continue
    const tipo=u.x!==v.x?'cambio':String(u.x)
    pares.push({c,modo,radio,tipo,familias:u.f===v.f?'misma':'distintas',contexto:ctx,
     a:u.ref,previoA:u.previo,centroA:u.centro,b:v.ref,previoB:v.previo,centroB:v.centro})
   }
  }
  for(const f of ['todas','distintas']){
   const p=pares.filter(z=>z.c===c&&z.modo===modo&&z.radio===radio&&(f==='todas'||z.familias===f))
   const k=s=>p.filter(z=>z.tipo===s),n=s=>new Set(k(s).map(z=>z.contexto)).size
   res.push({c,modo,radio,familias:f,n4:a.filter(t=>t.x===4).length,n50:a.filter(t=>t.x===50).length,
    marcos4:n('4'),marcos50:n('50'),marcosCambio:n('cambio'),pares4:k('4').length,pares50:k('50').length,
    paresCambio:k('cambio').length,cambioCon074:k('cambio').filter(z=>/(^|[.])74($|[.])/.test(z.contexto.split('|')[1])).length})
  }
 }
}
assert.equal(res.length,24)
tabla('alternar450',res)
tabla('repetidos450',casos)
tabla('pares450',pares)

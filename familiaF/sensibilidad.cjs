'use strict'
const {lista,bases,agrupar,comparar,assert,conteos}=require('./base.cjs')
const {red,media,macro,barajar,azar}=require('./transferencia.cjs')
const {pares}=require('../variantes/cruce.cjs')
const {D1,D2,linea}=require('../segmentacion/matrices.cjs')
const control=t=>t.unidad
const porLinea=t=>t.unidad+'/'+t.id
const mixtos=comparar(lista,control)
const dosFamilias=a=>{
 const b=agrupar(a.flat(),t=>t.base)
 return a.filter(([t])=>agrupar(b.get(t.base),x=>x.familia).size>=2)
}
function revisar(grupos,f=t=>1-t.simple,B=0){
 const filas=grupos.map(g=>{
  const {base,o,familia}=g[0],nf=g.filter(t=>t.y).length
  return {base,o,familia,nf,n:g.length,suma:g.reduce((s,t)=>s+f(t),0),positivos:g.filter(t=>t.y&&f(t)).length}
 })
 const calc=t=>t.positivos/t.nf-(t.suma-t.positivos)/(t.n-t.nf)
 const q=macro(filas.map(t=>({...t,valor:calc(t)})))
 const resumen={...conteos(grupos.flat()),estratos:filas.length,diferencia:red(q.valor),
  suben:q.base.filter(t=>t.valor>1e-9).length,bajan:q.base.filter(t=>t.valor< -1e-9).length}
 if(B){
  const rng=azar(658),nula=[],c=grupos.map(g=>g.map((_,i)=>i))
  for(let i=0;i<B;i++){
   for(const [j,t] of filas.entries()){
    const a=c[j]
    barajar(a,[a.map((_,i)=>i)],rng)
    let k=0
    for(let h=0;h<t.nf;h++)k+=+(a[h]<t.suma)
    t.positivos=k;t.valor=calc(t)
   }
   nula.push(red(macro(filas).valor))
  }
  const p=Math.min(1,2*(1+Math.min(nula.filter(x=>x>=resumen.diferencia).length,nula.filter(x=>x<=resumen.diferencia).length))/(B+1))
  Object.assign(resumen,{p_descriptiva:p,B,semilla:658})
 }
 return resumen
}
const minimo=comparar(lista,control,2)
const ver=a=>revisar(a,undefined,4999)
const restricciones={misma_linea:ver(comparar(lista,porLinea)),dos_familias:ver(dosFamilias(mixtos)),dos_por_clase:ver(minimo),
 ambas:ver(dosFamilias(minimo)),sin_A:ver(mixtos.filter(([t])=>t.o!=='A')),
 sin_copias:ver(mixtos.filter(([t])=>!['GK','HPQ'].includes(t.familia)))}
const sinUna=bases.map(b=>({sin:b,diferencia:revisar(mixtos.filter(([t])=>t.base!==b)).diferencia})).sort((a,b)=>a.diferencia-b.diferencia)
const tuplas=lista.filter(t=>{
 const {d1,d2}=pares.get(t.ref)
 return d1?.num===t.num&&d2?.num===t.num
}).map(t=>{
 const {d1,d2}=pares.get(t.ref)
 function compuesto(m,u){
  const a=linea(m,u.id)[u.g-1]
  assert.equal(Math.abs(a[u.k-1]),t.num)
  return +(a.length>1)
 }
 return {...t,D1:compuesto(D1,d1),D2:compuesto(D2,d2)}
})
const comun=comparar(tuplas,control)
const matrices={ubicables:tuplas.length,T:revisar(comun),D1:revisar(comun,t=>t.D1),D2:revisar(comun,t=>t.D2),
 diferencias:comun.flat().filter(t=>t.D1!==t.D2||t.D1===t.simple).map(t=>[t.ref,t.forma,1-t.simple,t.D1,t.D2])}
console.log(JSON.stringify({restricciones,sinUna,matrices},null,1))

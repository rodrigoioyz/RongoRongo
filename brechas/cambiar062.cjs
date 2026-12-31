'use strict'
// B841. Sustituir una posición de un grupo RRC manteniendo lo demás literal.
// Se permite retirar 62, no moverlo a otro grupo. La alternativa no tiene que ser una mano.
const {tabla,assert,fam}=require('./base.cjs')
const {keys,val,m}=require('./basesAccion.cjs')
const {D,nombre}=require('./voz062.cjs')
const {ok}=require('./tercera003.cjs')
const ids=new Map(D.map(t=>[nombre(t.id,'RRC'),t.id]))
const voz=k=>ids.get(k.split('-')[0])||'-'
const valido=v=>/^\d+[a-zA-Z]*$/.test(v)&&ok(parseInt(v))
const limpio=k=>val(k).split('.').every(valido)
const catalogo=keys.filter(limpio).map(k=>({k,a:val(k).split('.')}))
const grupos=[],pares=[],vecinos=[]
function margen(k,j,d){
 let n=0
 for(let r=d;;r+=d){
  const p=val(k,r),q=val(j,r)
  if(p==='-'||p!==q||!p.split('.').every(valido))return n
  n++
 }
}
for(const {k,a} of catalogo){
 if(a.at(-1)==='3'&&['200','600','256'].includes(a[0])&&a.length<=3)grupos.push({
  ref:k,grupo:val(k),base:a[0],interior:a.length===3?a[1]:'vacio',conf:m[k].confidence??'-',
  voz:voz(k),familia:fam(k[0]),anterior:val(k,-1),siguiente:val(k,1)})
 for(const [i,h] of a.entries()){
  if(h!=='62'||a.length<2)continue
  for(const {k:j,a:b} of catalogo){
   if(b.length!==a.length&&b.length!==a.length-1)continue
   const quitar=b.length!==a.length
   if(!quitar&&b[i]==='62')continue
   if(!a.every((x,r)=>r===i||b[r-(quitar&&r>i?1:0)]===x))continue
   const l=margen(k,j,-1),r=margen(k,j,1)
   const f={origen:k,grupo:val(k),pos:i+1,destino:j,otro:val(j),cambio:quitar?'vacio':b[i],
    con3:+a.includes('3'),conf1:m[k].confidence??'-',conf2:m[j].confidence??'-',
    mismaPieza:+(k[0]===j[0]),mismaFamilia:+(fam(k[0])===fam(j[0])),izq:l,der:r,
    voz1:voz(k),voz2:voz(j)}
   if(f.con3)pares.push(f)
   if(l&&r)vecinos.push({...f,antes:val(k,-1),despues:val(k,1)})
  }
 }
}
tabla('cuerpos003',grupos)
tabla('cambiar062',pares)
tabla('vecinos062',vecinos)
console.log('Grupos limpios con 62',catalogo.filter(t=>t.a.includes('62')).length,'con 62 y 3',catalogo.filter(t=>t.a.includes('62')&&t.a.includes('3')).length)
console.log('Pares con 3',pares.length,'dos lados',pares.filter(t=>t.izq&&t.der).length,'dos lados sin exigir 3',vecinos.length)
assert(grupos.some(t=>t.ref==='Bb8-004'&&t.interior==='10'))
assert(pares.some(t=>t.origen==='Bb12-022'&&t.destino==='Ba2-025'))

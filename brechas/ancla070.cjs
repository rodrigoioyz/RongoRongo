'use strict'
// B812. Ancla posterior, sin atravesar una laguna. En RRC solo se prescinde
// del campo f de 95.f. No se suprimen los otros sufijos ni se adivinan números.
const {grupos,ediciones}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const {keys,val,key}=require('./basesAccion.cjs')
const entornos=[],tramos=[],prefijos=[],coincidencias=[]
function guardar(c,a){
 for(const [i,t] of a.entries()){
  if(t.x!=='70'||a[i+1]?.x!=='7')continue
  const iz=a.slice(Math.max(0,i-8),i),de=a.slice(i,i+16)
  entornos.push({c,ref:t.ref,antes:iz.map(e=>e.x).join(' ')||'-',serie:de.map(e=>e.x).join(' ')})
  tramos.push({c,o:t.ref[0],iz,de})
  for(const [j,z] of a.entries())if(j>=i-8&&j<i+16)
   prefijos.push({c,ancla:t.ref,d:j-i,ref:z.ref,grupo:z.raw,componente:z.x})
 }
}
for(const c of ediciones)for(const b of grupos(c)){
 guardar(c,b.flatMap(t=>t.v.map(x=>({ref:t.ref,raw:t.raw,x:String(x)}))))
}
for(const c of ['RRC','RRCsinF']){
 let a=[]
 for(const k of [...keys].sort()){
  const y=val(k)
  if(a.length&&key(a.at(-1).ref,1)!==k){guardar(c,a);a=[]}
  if(y==='-'||y.includes('?')){guardar(c,a);a=[];continue}
  const grupo=c==='RRCsinF'&&y==='95.f'?'95':y
  for(const x of grupo.split('.'))a.push({ref:k,raw:y,x})
 }
 if(a.length)guardar(c,a)
}
for(const c of [...ediciones,'RRC','RRCsinF']){
 const a=tramos.filter(t=>t.c===c)
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  const x=a[i],y=a[j]
  const n=Math.min(x.de.length,y.de.length)
  let m=0
  while(m<n&&x.de[m].x===y.de[m].x)m++
  coincidencias.push({c,a:x.de[0].ref,b:y.de[0].ref,iguales:m,comun:x.de.slice(0,m).map(t=>t.x).join(' '),
   despuesA:x.de[m]?.x??'-',despuesB:y.de[m]?.x??'-'})
 }
}
assert(tramos.some(t=>t.c==='RRC'&&t.o==='H'))
tabla('ancla070',entornos)
tabla('prefijo070',prefijos)
tabla('pares070',coincidencias)

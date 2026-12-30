'use strict'
const {T,tramos,loc,rel,fuera,tabla,unicos,escribir}=require('./base.cjs')
// En T el brazo izquierdo contiene el componente inmediatamente unido a 071.
// No mezclar ventanas solapadas ni reutilizar los focos como control.
const objetivo=T.filter(t=>t.num===71&&t.k===t.tam&&t.k>1)
const ref=(t,a,b)=>Array.from({length:b-a+1},(_,i)=>rel(t,i+a))
const seguro=a=>a.every(t=>t&&!fuera(t))
const cadena=a=>a.map((t,i)=>t.forma+(i<a.length-1?t.sep:'')).join('')
const estratos=[],pares=[],otros=[]
for(const t of objetivo){
 const x=rel(t,-1),simples=T.filter(u=>u.num===x.num&&u.tam===1&&!fuera(u))
 const otras=T.filter(u=>u.num===x.num&&u.k===u.tam&&!fuera(u)&&u!==t)
 const r={ref:t.ref,grupo:t.raw,base:x.forma,reservada:+fuera(t),
  sola:simples.length,sola_en_I:simples.filter(v=>v.o==='I').length,
  misma_forma_sola:simples.filter(v=>v.forma===x.forma).length,fin_sin_071:otras.length}
 // El contexto se mide fuera del par X.071, incluso si forma parte de una figura mayor.
 for(const n of [2,1]){
  const orig=ref(x,-n,1+n)
  r['apta'+n]=+seguro(orig)
  if(!seguro(orig))continue
  const cont=orig.slice(0,n).concat(orig.slice(n+2)).map(t=>t.num).join('/')
  for(const u of T){
   if(rel(u,-1)?.num!==rel(x,-1).num)continue
   for(const l of [1,2]){
    const region=ref(u,-n,l-1+n)
    if(!seguro(region)||region.some(z=>orig.includes(z)))continue
    if(region.slice(0,n).concat(region.slice(n+l)).map(t=>t.num).join('/')!==cont)continue
    if(u.num!==x.num){otros.push({lados:n,origen:x.ref,control:u.ref,original:cadena(orig),alternativa:cadena(region)});continue}
    const b=rel(u,1),m=l===1?'sin071':b.num!==71?'otro':u.g===b.g?'unido':'separado'
    if(l===1&&b.num===71)continue
    pares.push({lados:n,ref:x.ref,control:u.ref,cambio:m,misma_base_literal:+(x.forma===u.forma),
     original:cadena(orig),alternativa:cadena(region),otra_familia:+(x.familia!==u.familia)})
   }
  }
 }
 estratos.push(r)
}
const a=estratos.filter(t=>!t.reservada)
const resumen={casos:a.length,bases:unicos(a.map(t=>t.base.slice(0,3))),
 conBaseSuelta:a.filter(t=>t.sola).length,conFormaSuelta:a.filter(t=>t.misma_forma_sola).length,
 completas:a.filter(t=>t.apta2).length,completasI:a.filter(t=>t.apta2&&t.ref.startsWith('I')).length,
 porRadio:[2,1].map(n=>({radio:n,otros:otros.filter(a=>a.lados===n).length,sitios:unicos(otros.filter(a=>a.lados===n).map(a=>a.origen)).length,n:tabla(pares.filter(t=>t.lados===n),t=>t.cambio)})),pares,dosPorLado:otros.filter(t=>t.lados===2)}
escribir(resumen,{uniones:estratos})

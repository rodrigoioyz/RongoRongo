'use strict'
// B839. Repartir todos los componentes entre segmentos en orden, sin cruzar grupos.
// Se pueden reunir vecinos dentro de un grupo. Ningún grupo se pierde.
const {tabla,assert}=require('./base.cjs')
const {M}=require('./voz062.cjs')
const {val}=require('./basesAccion.cjs')
const tramos=[],anclas=[],otros=[],rrc=[]
function* cortes(a){
 if(!a.length){yield [];return}
 for(let n=1;n<=a.length;n++)for(const resto of cortes(a.slice(n)))yield [a.slice(0,n),...resto]
}
function* resolver(x,desde,hasta,n){
 if(desde>hasta){if(!n)yield [];return}
 if(n<hasta-desde+1||n>x.slice(desde-1,hasta).flat().length)return
 for(const z of cortes(x[desde-1]))for(const l of resolver(x,desde+1,hasta,n-z.length))
  yield [...z.map(q=>({g:desde,s:q.join('.')})),...l]
}
for(const {c,id,x,y} of M){
 const P=x.flatMap((g,i)=>g.join('.')==='73.6'?[i+1]:[])
 const V=y.flatMap((w,i)=>w.includes(408)&&w.includes(413)?[i+1]:[])
 const U=x.flatMap((g,i)=>g.join('.')==='65.200.65'?[i+1]:[])
 const Z=y.flatMap((w,i)=>w.includes(345)&&w.includes(176)?[i+1]:[])
 if(P.length||V.length||U.length||Z.length)anclas.push({c,id,grupos:P.join(',')||'-',rutuPahu:V.join(',')||'-',doble:U.join(',')||'-',eruaHokohuki:Z.join(',')||'-'})
 function guardar(nombre,g,h,v,z){
  let sol=0
  for(const a of resolver(x,g,h,z-v+1)){
   sol++
   for(const [i,t] of a.entries())tramos.push({c,id,nombre,sol,W:v+i,G:t.g,grupo:x[t.g-1].join('.'),centro:t.s,voz:y[v+i-1].join('.')})
  }
  console.log(c,nombre,sol)
 }
 if(id==='Bv12'){
  assert.equal(P.length,2);assert.equal(V.length,2)
  guardar('entre',P[0],P[1]-1,V[0],V[1]-1)
  guardar('final',P[1],U[0]-1,V[1],Z[0]-1)
 }
 if(id==='Ab3')guardar('inicio',1,5,1,10)
 // Dos proyecciones locales de control solo por hipótesis, sin cambiar el criterio general.
 if(id==='Cb10'||id==='Bv11'){
  const [g,w,n]=id==='Cb10'?[9,10,5]:[35,42,6]
  const a=x.flatMap((v,i)=>v.map(t=>({t,g:i+1}))).filter(t=>t.g>=g)
  for(const [i,t] of a.slice(0,n).entries())otros.push({c,id,G:t.g,signo:t.t,W:w+i,voz:y[w+i-1].join('.')})
 }
}
for(const [id,base,g,h,w,z,anclasW] of [['Bv12','Bb12',21,23,27,32,[21,21,22,22,23,23]],['Ab3','Av3',1,5,1,10,null]]){
 const x=Array.from({length:h},(_,i)=>val(base+'-'+String(i+1).padStart(3,'0')).split('.'))
 const y=M.find(t=>t.id===id).y
 let sol=0
 for(const a of resolver(x,g,h,z-w+1)){
  sol++
  const misma=anclasW?a.every((t,i)=>t.g===anclasW[i]):a[5].s==='600'&&a[8].s==='40'
  rrc.push({id,sol,anclas:+misma,desde:w,hasta:z,reparto:a.map(t=>t.s).join(' '),
   hahau:a.flatMap((t,i)=>y[w+i-1].includes(81)?[t.s]:[]).join('/'),
   manoEnVoz:a.flatMap((t,i)=>t.s.split('.').includes('62')?[w+i]:[]).join(',')})
 }
}
tabla('cortesRRC062',rrc)
tabla('tramosHau',tramos)
tabla('anclasHau',anclas)
tabla('alternativasHau',otros)

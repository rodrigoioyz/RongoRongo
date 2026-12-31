'use strict'
// B859. R194 estableció la correspondencia de los inicios. Leer hacia atrás desde ellos.
const {assert,tabla}=require('./base.cjs')
const {filas,grupos,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const antes=[],sensibilidad=[],fuera=[]
const anclas={Ca10:[[9,8],[19,16],[25,23]],Ca11:[[5,5],[14,16]],Ca12:[[1,1]]}
const voces={tupu:[125],vai:[111,646],arbol:[491,666,664]}
const tiene=(a,l)=>+a.some(t=>l.includes(t))
const figura=(id,g,c)=>grupos(id,c).find(t=>t.g===g)
for(const [id,pares] of Object.entries(anclas))for(const [W,G] of pares){
 const ant=W===1?'Ca11':id
 const y=filas.find(t=>t.id===ant).y
 const w=W===1?y.length:W-1,g=G===1?33:G-1
 const voz=filas.find(t=>t.id===id).y.slice(W-1,W+3)
 assert([220,77,178,40].every((x,i)=>voz[i].includes(x)),id)
 const row={ancla:id+' W'+W+' G'+G,anterior:ant+' W'+w+' G'+g,Wmenos3:glosa(y[w-3]),Wmenos2:glosa(y[w-2]),Wmenos1:glosa(y[w-1])}
 for(const c of ed){
  const a=figura(id,G,c)
  assert(a.x===760&&figura(id,G+1,c).x===40,id)
  row[c]=[g-2,g-1,g].map(j=>figura(ant,j,c).raw).join(' ')
 }
 antes.push(row)
 for(const n of [1,2,3]){
  const z=y.slice(w-n,w).flat()
  sensibilidad.push({ancla:row.ancla,n,...Object.fromEntries(Object.entries(voces).map(([k,l])=>[k,tiene(z,l)]))})
 }
}
for(const c of ed)for(const muestra of ['fuera_serie','sin_Mamari','sin_Mamari_ni_kihikihi']){
 const L=filas.filter(t=>muestra==='fuera_serie'?!(t.id in anclas):t.id[0]!=='C'&&(muestra==='sin_Mamari'||!t.kihikihi))
 for(const [k,ns] of Object.entries(voces))for(const signo of [70,'10f']){
  if(signo==='10f'&&['D1','D2'].includes(c))continue
  const cuenta=r=>signo===70?!!r.freq[c][70]:grupos(r.id,c).some(t=>/(^|[.:])0?10f($|[.:])/.test(t.raw))
  const con=L.filter(cuenta),sin=L.filter(r=>!cuenta(r))
  const n=a=>a.filter(t=>tiene(t.y.flat(),ns)).length
  fuera.push({c,muestra,signo,k,aciertos:n(con),total_con:con.length,omisiones:n(sin),total_sin:sin.length})
 }
}
tabla('antesMoko',antes)
tabla('cortesMoko',sensibilidad)
tabla('controlMoko',fuera)

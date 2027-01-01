'use strict'
// B989. Contacto literal dentro y fuera de la ligadura. Un testigo gráfico a la vez.
const {ed,ok}=require('./tercera003.cjs'),{filas,S}=require('./tupu.cjs'),{tabla}=require('./base.cjs')
const {nombre}=require('./voz062.cjs')
const L=[],res=[],canjes=[],manos=[6,62,64]
for(const c of ed){
 const voz=new Map(filas.map(t=>[nombre(t.id,c),t.id])),todos=[]
 for(const [linea,a] of S[c]){
  const v=[]
  for(const t of a){
   if(t.k===1)v.push({ref:t.ref,s:t.raw,x:[],b:0})
   if(!t.k){if(v.length)v.at(-1).b=1;continue}
   v.at(-1).x.push(t.x)
  }
  const vecino=t=>t&&t.x.every(ok)?t.s:'-'
  for(let j=0;j<a.length-1;j++){
   const t=a[j],u=a[j+1],h=t.x===74?u.x:u.x===74?t.x:0
   if(!manos.includes(h))continue
   const i=v.findIndex(z=>z.ref===t.ref),n=t.ref===u.ref?i:i+1
   const prev=v[i-1]?.b?'-':vecino(v[i-1]),post=v[n]?.b?'-':vecino(v[n+1])
   const tipo=i===n?'unido':'separado',orden=t.x===74?'74-H':'H-74'
   const raw=i===n?t.raw:t.raw+' '+u.raw,grupo=raw.replace(/(^|[. :])0*(6|62|64)(?=[. :]|$)/g,'$1H')
   const q={c,linea,voz:voz.get(linea)||'-',ref:t.ref,fin:u.ref,mano:h,tipo,orden,prev,raw,post,grupo}
   L.push(q);todos.push(q)
  }
 }
 for(const mano of manos)for(const tipo of ['unido','separado'])for(const orden of ['H-74','74-H']){
  const A=todos.filter(t=>t.mano===mano&&t.tipo===tipo&&t.orden===orden)
  res.push({c,mano,tipo,orden,total:A.length,conVoz:A.filter(t=>t.voz!=='-').length,exactos:A.filter(t=>t.raw.split(/[. :]/).length===2).length})
 }
 // Solo dos componentes simples. La rúbrica 'numerico' permite letras distintas.
 for(const a of todos.filter(t=>t.mano===62&&t.tipo==='unido'&&t.raw.split('.').length===2))for(const h of [6,64])for(const nivel of ['literal','numerico']){
  const b=todos.filter(t=>t.tipo===a.tipo&&t.orden===a.orden&&t.mano===h&&t.raw.split('.').length===2&&(nivel==='numerico'||t.grupo===a.grupo))
  const iz=t=>a.prev!=='-'&&t.prev===a.prev,de=t=>a.post!=='-'&&t.post===a.post
  canjes.push({c,ref:a.ref,raw:a.raw,h,nivel,n:b.length,izq:b.filter(iz).length,der:b.filter(de).length,ambos:b.filter(t=>iz(t)&&de(t)).length,linea:b.filter(t=>a.linea===t.linea).map(t=>t.ref).join(' ')||'-',vecinos:b.filter(t=>iz(t)||de(t)).map(t=>t.ref).join(' ')||'-'})
 }
}
tabla('manosConFruto',L)
tabla('totalesManosFruto',res)
tabla('paresManosFruto',canjes)

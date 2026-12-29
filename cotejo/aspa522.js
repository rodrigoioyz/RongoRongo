'use strict'
const {L,prueba,casar}=require('./exacto522f'),{salida}=require('./base')
const lista=L.filter(t=>t.id!=='Cb13')
const tipos={
 '522f':t=>t.s==='522f','099 limpio':t=>/^0?99$/.test(t.s),'099 otras letras':t=>t.x===99&&!/^0?99$/.test(t.s),
 '059':t=>t.x===59,'otros 520':t=>t.x>=520&&t.x<=529&&t.x!==522,
 '530-539':t=>t.x>=530&&t.x<540,'290 y 390':t=>[290,390].includes(t.x),
 'otros 200-499':t=>t.x>=200&&t.x<500&&![290,390].includes(t.x)
}
function comparar(pred,k,det){
 const obs=prueba(pred,k,lista,det)
 // Para cada renglón se mueve la serie entera. Distribución del total por convolución.
 let d=[1]
 for(const {a,f,m} of lista){
  const items=a.filter(pred)
  if(!items.length)continue
  const q=Array(items.length+1).fill(0)
  for(let z=0;z<m;z++){
   const w=f.flatMap((_,j)=>f[(j+z)%m].voz.includes(k)?[j]:[])
   q[casar(items,w,1).filter(t=>t!=null).length]++
  }
  const nuevo=Array(d.length+q.length-1).fill(0)
  d.forEach((p,i)=>q.forEach((x,j)=>{if(p&&x)nuevo[i+j]+=p*x/m}))
  d=nuevo
 }
 return {...obs,media:d.reduce((s,x,i)=>s+x*i,0),cola:d.slice(obs.total[2]).reduce((a,b)=>a+b,0)}
}
const datos=Object.entries(tipos).map(([tipo,p],i)=>({tipo,ariki:comparar(p,48,i<6),atariki:comparar(p,14,false),tagata:comparar(p,28,false)}))
const pares=lista.flatMap(({id,a,f})=>{
 const z=a.filter(t=>t.x===99||t.s==='522f')
 if(!z.some(t=>t.x===99)||!z.some(t=>t.s==='522f'))return []
 const palabras=f.filter(t=>t.voz.includes(48)||t.voz.includes(14))
 return [{id,z,pares:casar(z,palabras.map(t=>t.lectura-1),1).map(i=>i==null?null:f[i]),palabras}]
})
const titulo=lista.flatMap(({id,f})=>f.filter(t=>t.voz.includes(14)).map(w=>({id,w})))
salida('aspa522',{datos,pares,titulo})

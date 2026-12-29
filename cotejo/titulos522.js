'use strict'
const {L,T,num,componentes}=require('./exacto522f'),{salida,tabla}=require('./base')
const segmentos=[],palabras=[],entorno=[],testigos=[]
const codigos=[48,14,430,64,6,10]
for(const {id,a,f,n,m} of L){
 const grupos=a.filter(t=>t.k.some(x=>[99,522,523].includes(x))).map(t=>[t.G,t.s])
 for(const [i,t] of f.entries()){
  if(t.voz.includes(48)){
   segmentos.push({id,W:t.W,voz:t.voz,izq:f[i-1]?.voz,der:f[i+1]?.voz,grupos})
   t.voz.forEach((w,j)=>{
    if(w!==48)return
    palabras.push({id,W:t.W,pos:j+1,antes:t.voz[j-1]??null,despues:t.voz[j+1]??null,
     ant:t.voz[j-1]??f[i-1]?.voz.at(-1)??null,sig:t.voz[j+1]??f[i+1]?.voz[0]??null})
   })
  }
  if(t.voz.some(x=>[10,14,430].includes(x))){
   const G=Math.floor((i+.5)*n/m)
   testigos.push({id,W:t.W,voz:t.voz,G:G+1,g:a.slice(Math.max(0,G-2),G+3).map(t=>t.s),grupos})
  }
 }
}
const resumen=codigos.map(c=>{
 const y=L.flatMap(l=>l.f.filter(t=>t.voz.includes(c)))
 const junto=segmentos.filter(t=>t.voz.includes(c))
 return {c,W:y.length,veces:y.flatMap(t=>t.voz).filter(w=>w===c).length,junto:junto.map(t=>[t.id,t.W]),
  detras:palabras.filter(t=>t.despues===c),detrasSinCorte:palabras.filter(t=>t.sig===c)}
})
const vecinos=Object.entries(T).flatMap(([id,s])=>{
 const g=s.replace(/\*$/,'').split('-')
 return g.flatMap((t,i)=>num(t)===522?[{id,G:i+1,s:t,antes:g[i-1],despues:g[i+1]}]:[])
})
const contiguos=vecinos.filter(t=>[t.antes,t.despues].some(x=>x&&num(x)===50))
const comprobacion=segmentos.filter(t=>t.voz.length===2&&[3,7].includes(t.voz[0])&&t.voz[1]===48)
salida('titulos522',{resumen,segmentos,palabras,testigos,contiguos,breves:comprobacion.map(t=>[t.id,t.W]),antes:tabla(palabras.map(t=>t.antes)),despues:tabla(palabras.map(t=>t.despues))})

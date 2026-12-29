'use strict'
const {matrices,plano,T}=require('./tramo450'),{salida}=require('./base')
function tramos(m){
 const corridas=[],derechas=[],pares=[]
 for(const [id,g] of m){
  const z=plano(g)
  const esPar=i=>z[i]?.x===4&&z[i+1]?.x===2
  for(let i=0;i<z.length;i++){
   if(esPar(i)&&esPar(i+2)&&!esPar(i-2)){
    let j=i
    while(esPar(j))j+=2
    const G=z[i].G
    corridas.push({id,G,veces:(j-i)/2,antes:g.slice(Math.max(0,G-6),G-1),despues:g.slice(z[j-1].G,z[j-1].G+2),
      simples:z.slice(i,j).every(t=>g[t.G-1].length===1)})
   }
  }
  for(const [i,t] of g.entries()){
   if(t.join()==='99'||t.join()==='522'){
    const a=g[i-1]||[],b=g[i+1]||[]
    if(a.includes(670)||a.includes(671)||a.includes(3)||b.join()==='4')derechas.push({
      id,G:i+1,fig:t[0],antes:a,despues:g.slice(i+1,i+7),izq:i?g[i-2]:undefined})
   }
   if(t.includes(40)&&g[i+1]?.includes(50))pares.push({id,G:i+1,grupos:g.slice(i,i+6)})
  }
 }
 return {corridas,derechas,pares}
}
const inicio=T.Cb10.replace(/\*$/,'').split('-').slice(-4).concat(T.Cb11.split('-').slice(0,6))
salida('colaCuatro',{datos:matrices.map(tramos),inicio})

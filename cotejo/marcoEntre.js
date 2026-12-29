'use strict'
const {matrices,plano,T}=require('./cadenaEntre'),{salida}=require('./base')
// No se exige una ligadura. Registrar TODAS las continuaciones, incluyendo el final dañado.
const datos=matrices.map(m=>{
 const inicios=[],finales=[]
 for(const [id,g] of m){
  const z=plano(g)
  const ventana=(i,j)=>({id,G:z[i].G,K:z[i].K,elementos:z.slice(i,j).map(t=>t.x),
   grupos:g.slice(z[i].G-1,z[Math.min(z.length,j)-1].G),
   letras:m===matrices[0]?T[id].split('-').slice(z[i].G-1,z[Math.min(z.length,j)-1].G):undefined})
  for(let i=0;i<z.length;i++){
   if(z[i].x===22&&[243,343].includes(z[i+1]?.x)){
    const despues=z.slice(i+2,i+8),k=despues.findIndex(t=>t.x===11)
    inicios.push({...ventana(i,i+12),hasta11:k<0?null:k,anterior:k>=0?z[i+k+1].x:null,
     contieneDuda:despues.some(t=>!t.x),truncado:despues.length<6})
   }
   if(z[i].x===11&&[99,522].includes(z[i-1]?.x)){
    const l=z.slice(Math.max(0,i-7),i).map(t=>t.x)
    finales.push({G11:z[i].G,anterior:z[i-1].x,pre:l,
     hay22:l.some((x,j)=>x===22&&[243,343].includes(l[j+1])),contexto:ventana(i-1,i+6)})
   }
  }
 }
 return {inicios,finales}
})
salida('marcoEntre',{datos})

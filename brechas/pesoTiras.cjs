'use strict'
// B852. Sensibilidad después del resultado negativo de B850. Sin selección por exactitud.
const {tabla,assert}=require('./base.cjs')
const {pruebas,vecinos,dist}=require('./predecirTiras.cjs')
const metodos={todos:dist,niveles:(a,b)=>Math.abs(a.niv-b.niv),sentido:(a,b)=>+(a.sent!==b.sent),
 union:(a,b)=>+(a.union!==b.union),ejes:(a,b)=>+(a.ejes!==b.ejes)}
const k=a=>a.filter(t=>t.y==='K').length
const pred=[],balance=[]
for(const prueba of ['unico','orden'])for(const sub of ['todos','solo3']){
 const a=pruebas[prueba].filter(t=>sub==='todos'||!t.real)
 for(const [rasgo,distancia] of Object.entries(metodos)){
  const p=a.map(t=>{
   const entrenamiento=a.filter(u=>t.o!==u.o)
   const d=entrenamiento.map(u=>distancia(t,u)).sort((a,b)=>a-b)[2]
   const v=entrenamiento.filter(u=>distancia(t,u)<=d)
   if(rasgo==='todos')assert.equal(v.length,vecinos(t,a).length)
   const nK=k(entrenamiento),nM=entrenamiento.length-nK,vK=k(v),vM=v.length-vK
   assert(nK*nM>0)
   // Cada clase tiene peso total 1. Si no distingue, se informa empate y también la opción conservadora M.
   const signo=Math.sign(vK*nM-vM*nK)
   const r={prueba,sub,rasgo,id:t.id,ref:t.ref,forma:t.final,W:t.w,voz:t.y,nK,nM,vK,vM,
    igualado:signo>0?'K':'M',empate:+!signo}
   pred.push(r);return r
  })
  for(const fuera of ['ABCE','A','B','C','E']){
   const q=p.filter(t=>fuera.includes(t.id[0]))
   const aciertos=y=>q.filter(t=>t.voz===y&&t.igualado===y).length
   const M=q.filter(t=>t.voz==='M').length,K=q.length-M,okM=aciertos('M'),okK=aciertos('K')
   balance.push({prueba,sub,rasgo,fuera,M,okM,K,okK,aciertos:okK+okM,n:q.length,
    equilibrada:M&&K?+((okM/M+okK/K)/2).toFixed(6):'-',empates:q.filter(t=>t.empate).length})
  }
 }
}
tabla('sensibilidadTiras',balance)
tabla('votosTiras',pred)

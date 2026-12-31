'use strict'
// B805. El rasgo del primer componente y la letra del vecino se conservan en T.
const {extraer,tabla,assert}=require('./base.cjs')
const ediciones=['T','D1','D2']
function* grupos(c){
 for(const {id,o,f,a} of extraer(c,()=>true).tramos){
  let b=[]
  for(let j=0;j<a.length;j++){
   const t=a[j]
   if(t.k!==1||a[j+t.n-1]?.g!==t.g)continue
   if(b.length&&b.at(-1).g+1!==t.g){yield b;b=[]}
   const nums=a.slice(j,j+t.n).map(z=>z.x)
   b.push({ref:id+'#'+t.g,id,o,f,g:t.g,raw:t.raw,x:t.x,v:nums,n:nums.join('.'),solo:nums.length===1,
    letra:c==='T'&&/[A-Za-z]/.test(t.raw)?1:0})
  }
  if(b.length)yield b
 }
}
const es=z=>z&&z.solo&&[4,50].includes(z.x)
const unir=a=>a.map(t=>t.n).join(' ')
const punto=(b,i)=>b[i]?.raw??'-'
const signo=z=>z?.solo?z.x:0
module.exports={grupos,es,unir,punto,signo,ediciones}
if(require.main===module){
 const casos=[],resumen=[]
 for(const c of ediciones){
  const bases=[606,206,600,200]
  for(const b of grupos(c))for(const [i,t] of b.entries()){
   const y=b[i+1]
   if(!bases.includes(t.x)||t.v.includes(74)||!y)continue
   casos.push({c,ref:t.ref,fam:t.f,inicio:t.x,clase:t.solo?'simple':'compuesto',antes:punto(b,i-1),
    grupo:t.raw,der:y.raw,aislado:signo(y),despues:punto(b,i+2),marca:c==='T'?(t.letra||y.letra):'NA'})
  }
  for(const x of bases)for(const tipo of ['simple','compuesto','ambos']){
   for(const filtro of c==='T'?['numerico','sinLetras']:['numerico']){
    const a=casos.filter(t=>t.c===c&&t.inicio===x&&(tipo==='ambos'||t.clase===tipo)&&(filtro==='numerico'||t.marca===0))
    const r=n=>a.filter(t=>t.aislado===n)
    resumen.push({c,x,tipo,filtro,total:a.length,sig4:r(4).length,sig50:r(50).length,otros:a.length-r(4).length-r(50).length,
      refs4:r(4).map(t=>t.ref).join(',')||'-',refs50:r(50).map(t=>t.ref).join(',')||'-'})
   }
  }
 }
 assert(casos.every(t=>!/(^|[.':;])0?74(?![0-9])/.test(t.grupo)))
 tabla('sin074',resumen)
 tabla('vecinosSin074',casos)
}

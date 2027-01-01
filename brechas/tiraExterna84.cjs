'use strict'
// B1019 · seguimiento de B1017. node brechas/tiraExterna84.cjs cotejo [--verificar]
const {keys,val,tabla,assert}=require('./basesAccion.cjs')
const fam=k=>'HPQ'.includes(k[0])?'HPQ':'GK'.includes(k[0])?'GK':k[0]
const universo=keys.filter(k=>!'ABCE'.includes(k[0]))
const con=universo.filter(k=>val(k).endsWith('.3'))
const sin=universo.filter(k=>!val(k).endsWith('.3'))
const legible=s=>s.split('.').every(t=>/^[1-9][0-9]*[a-zA-Z]*$/.test(t)&&![128,999].includes(parseInt(t,10)))
const base=k=>val(k).slice(0,-2)
const ventana=(k,d)=>[1,-1,2,-2].slice(0,2*d).map(i=>val(k,i))
const suficiente=(k,d)=>legible(val(k))&&ventana(k,d).every(legible)
const mismo=(k,j,d)=>ventana(k,d).every((v,i)=>v===ventana(j,d)[i])
const resumen=[],pares=[]
for(const d of [1,2])for(const criterio of ['soportes','familias','sinHPQ']){
 const adm=k=>suficiente(k,d)&&(criterio!=='sinHPQ'||fam(k)!=='HPQ')
 const A=con.filter(adm),B=sin.filter(adm)
 const rivales=k=>B.filter(j=>val(j)===base(k)&&(criterio==='soportes'?k[0]!==j[0]:fam(k)!==fam(j)))
 let probables=0,n=0,positivos=0,controles=0
 for(const k of A){
  const rs=rivales(k)
  if(rs.length)probables++
  const hits=rs.filter(j=>mismo(k,j,d))
  n+=hits.length
  if(hits.length)positivos++
  if(A.some(j=>val(j)===val(k)&&(criterio==='soportes'?k[0]!==j[0]:fam(k)!==fam(j))&&mismo(k,j,d)))controles++
  for(const j of hits)pares.push({d,criterio,con:k,sin:j,forma:val(k),base:val(j),
     antes:ventana(k,d).filter((v,i)=>i%2).reverse().join(' '),despues:ventana(k,d).filter((v,i)=>!(i%2)).join(' ')})
 }
 resumen.push({d,criterio,con_contexto:A.length,con_base_externa:probables,positivos,pares:n,control_con_tira:controles})
}
assert.equal(con.length,178)
console.log('Total',universo.length,'final .3',con.length,'formas',new Set(con.map(base)).size)
tabla('tiraExterna84',resumen)
tabla('testigosTira84',pares)

'use strict'
const {bloques}=require('./red.cjs')
const {loc,tabla,frac,fmt,assert}=require('./base.cjs')
const rs=bloques(6)
const uniforme=(A,B)=>A.every((t,i)=>!i||(A[i-1].g===t.g)===(B[i-1].g===B[i].g))
const minus=t=>t.f.replace(/f/g,'')
function calcular({par,A,B}){
 const estado=A.map((x,i)=>{
  const y=B[i]
  return minus(x)===minus(y)?+x.f.includes('f')-y.f.includes('f'):null
 })
 let mas=0,menos=0,n=0,aristas=0,parMas=0,parMenos=0,opuestos=0
 const loci=[]
 estado.forEach((e,i)=>{
  if(e===null)return
  n++;mas+=+(e>0);menos+=+(e<0)
  if(!i||estado[i-1]===null)return
  aristas++
  const d=estado[i-1]
  if(e*d<0)opuestos++
  if(e*d>0){
   parMas+=+(e>0);parMenos+=+(e<0)
   loci.push([loc(A[i-1]),fmt(A.slice(i-1,i+1)),loc(B[i-1]),fmt(B.slice(i-1,i+1))].join(' '))
  }
 })
 const media=k=>n<2?0:aristas*k*(k-1)/(n*(n-1))
 return {par,inicioA:loc(A[0]),inicioB:loc(B[0]),longitud:A.length,limites:+uniforme(A,B),n,mas,menos,
  aristas,parMas,parMenos,opuestos,Eplus:media(mas),Eminus:media(menos),vecinos:loci.join(' / '),
  estados:estado.map(x=>x===null?'x':x>0?'+':x<0?'-':'.').join('')}
}
const filas=rs.map(calcular),r=[]
const total=['longitud','n','mas','menos','aristas','parMas','parMenos','opuestos','Eplus','Eminus']
for(const corte of ['todos','sinGK','sinGoK'])for(const iguales of [0,1]){
 const f=filas.filter(x=>(!iguales||x.limites)&&(corte==='todos'||(corte==='sinGK'?x.par!=='GK':!/[GK]/.test(x.par))))
 const obj={corte,iguales,tramos:f.length}
 for(const k of total)obj[k]=frac(f.reduce((s,x)=>s+x[k],0),1)
 r.push(obj)
}
assert.equal(filas.length,86)
tabla('vecinas',r)
tabla('sitiosF',filas.map(x=>({...x,Eplus:frac(x.Eplus,1),Eminus:frac(x.Eminus,1)})))

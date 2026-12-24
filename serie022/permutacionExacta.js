'use strict'
// R213. Una permutación cuenta una vez aunque varias ventanas empaten.
// El máximo incluye los dos sentidos y todas las ventanas de nueve de una lista.
const assert=require('node:assert/strict')
const listas=require('./repeticionesListas.json')
const {datos}=require('./graficos.js')
function vector(f){
 const a=[]
 for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)a.push(f(i,j))
 const mu=a.reduce((x,y)=>x+y,0)/36
 const magnitud=Math.sqrt(a.reduce((s,v)=>s+(v-mu)**2,0))
 return a.map(v=>magnitud?(v-mu)/magnitud:0)
}
function ventanas({n,repeticiones}){
 const out=[]
 for(let k=1;k<=n-8;k++)out.push(vector((i,j)=>Math.min(2,
  repeticiones.filter(g=>g.includes(k+i)&&g.includes(k+j)).length)))
 return out
}
function plantilla(fusion){
 const codigos=datos[0].P.entre.map(x=>x.componentes)
 const en=codigos.map(cs=>new Set(cs.map(c=>fusion&&c===81?8:c)))
 // Dos entradas de la misma clase son intercambiables a efectos de intersecciones.
 const compartidos=[...new Set(en.flatMap(s=>[...s]))].filter(c=>en.filter(s=>s.has(c)).length>1)
 assert.deepEqual([...compartidos].sort((a,b)=>a-b),fusion?[8,61]:[8,61,81])
 const v=en.map(cs=>compartidos.reduce((m,c,j)=>cs.has(c)?m|(1<<j):m,0))
 const patron=p=>vector((i,j)=>((p[i]&p[j]).toString(2).match(/1/g)||[]).length)
 const piezas=[]
 function generar(p,resto){
  if(!resto.length){piezas.push(patron(p));return}
  for(const valor of new Set(resto)){
   const copia=[...resto];copia.splice(copia.indexOf(valor),1)
   generar([...p,valor],copia)
  }
 }
 generar([],v)
 assert.equal(piezas.length,fusion?504:1512)
 return {piezas,orden:patron(v),inverso:patron([...v].reverse())}
}
function evaluar(pl,lista){
 const v=ventanas(lista)
 const indice=[]
 for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){
  const a=8-j,b=8-i
  indice.push(a*(17-a)/2+b-a-1)
 }
 const inv=v.map(x=>indice.map(i=>x[i]))
 function mejor(p,vs){
  let max=-Infinity
  for(const w of vs){
   let t=0
   for(let j=0;j<36;j++)t+=p[j]*w[j]
   if(t>max)max=t
  }
  return max
 }
 const directo=mejor(pl.orden,v),inverso=mejor(pl.inverso,v),obs=Math.max(directo,inverso)
 assert(Math.abs(inverso-mejor(pl.orden,inv))<1e-10)
 const ambos=v.concat(inv)
 const favor=pl.piezas.filter(p=>mejor(p,ambos)>=obs-1e-10).length
 assert(favor>=1)
 const red=x=>+x.toFixed(7)
 return {directo:red(directo),inverso:red(inverso),favor,total:pl.piezas.length,p:red(favor/pl.piezas.length)}
}
function calcular(){
 const a=plantilla(true),b=plantilla(false)
 return listas.map(l=>({lista:l.lista,unidos:evaluar(a,l),separados:evaluar(b,l)}))
}
function comprobar(){
 const r=calcular()
 assert.equal(r.length,12)
 assert(r.slice(0,8).every(x=>x.unidos.p>.05/8&&x.separados.p>.05/8))
 assert.deepEqual(r.map(x=>x.unidos.favor),[186,186,504,42,158,42,504,88,16,18,22,408])
 assert.deepEqual(r.map(x=>x.separados.favor),[300,210,1512,322,1242,376,1512,72,428,24,118,814])
 assert.equal(r[2].unidos.p,1)
 assert.equal(r[6].separados.p,1)
 return r
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={calcular,comprobar,plantilla,evaluar,ventanas}

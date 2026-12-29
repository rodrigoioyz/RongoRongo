// B110. node baston/longitudFormula.js [--verificar] tras verificar entreBarras
'use strict'
const assert=require('node:assert/strict'),b=require('./entreBarras.json')
const num=s=>s.match(/\d{3}/g)??[]
function evaluar(t,letras){
 const a=t.v.map(q=>letras?q:num(q).join('.')),rachas=[]
 for(let i=0,j;i<a.length;i=j){
  j=i+1
  if(!num(a[i]).includes('076'))while(j<a.length&&a[j]===a[i])j++
  if(j>i+1)rachas.push({puesto:i+1,copias:t.v.slice(i,j),n:j-i})
 }
 const G=a.length,N=t.n076,d=G-3*N,ahorro=rachas.reduce((s,h)=>s+h.n-1,0)
 return {k:t.k,G,N,d,rachas,ahorro,despues:d-ahorro,
  foco:rachas.some(h=>['280','048'].includes(num(h.copias[0]).join('.')))}
}
function resultados(letras){
 const casos=b.filas.filter(t=>!t.causa&&t.n076>1).map(t=>evaluar(t,letras))
 const cuenta=(a,c)=>[a.filter(x=>x[c]<0).length,a.filter(x=>!x[c]).length,a.filter(x=>x[c]>0).length]
 const tabla=a=>({n:a.length,antes:cuenta(a,'d'),despues:cuenta(a,'despues'),mejoran:a.filter(t=>Math.abs(t.d)>Math.abs(t.despues)).map(t=>t.k),empeoran:a.filter(t=>Math.abs(t.d)<Math.abs(t.despues)).map(t=>t.k)})
 return {todos:tabla(casos),pares:tabla(casos.filter(t=>t.rachas.some(h=>h.n===2))),largas:tabla(casos.filter(t=>t.rachas.some(h=>h.n>2))),
  foco:tabla(casos.filter(t=>t.foco)),casos}
}
const dudas=b.filas.filter(t=>t.causa==='duda')
const con=dudas.filter(t=>t.v.some(q=>num(q).includes('076')))
const firmes=con.filter(t=>t.v.some(q=>num(q).includes('076')&&!/[?!()]/.test(q)&&!num(q).includes('000')))
const control={total:dudas.length,con:con.length,firmes:firmes.length,
  ninguno:dudas.filter(t=>!con.includes(t)).map(t=>t.k),soloDudosos:con.filter(t=>!firmes.includes(t)).map(t=>t.k)}
const datos={sha256:b.sha256,literal:resultados(true),numerica:resultados(false),control}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./longitudFormula.json'));console.log('OK longitudFormula')
}else console.log(JSON.stringify(datos))

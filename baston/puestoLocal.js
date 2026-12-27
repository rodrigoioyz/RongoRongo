// B111. node baston/puestoLocal.js [--verificar] tras entreBarras
'use strict'
const assert=require('node:assert/strict'),b=require('./entreBarras.json')
const num=s=>s.match(/\d{3}/g)??[]
const bueno=s=>num(s).length>1&&num(s).at(-1)==='076'&&num(s).filter(x=>x==='076').length===1
const analizar=(v,i,j)=>{
 const a=v.slice(i,j),rachas=[]
 for(let r=0,z;r<a.length;r=z){
  z=r+1
  while(z<a.length&&a[r]===a[z])z++
  if(z-r>1)rachas.push({de:r+1,hasta:z,codigo:a[r]})
 }
 const g=a.length,h=g-rachas.reduce((s,q)=>s+q.hasta-q.de,0)
 return {v:a,g,h,rachas}
}
const admisibles=[],fuera=[]
for(const t of b.filas.filter(q=>!q.causa)){
 const {v,k,n076}=t
 const ii=v.flatMap((s,i)=>num(s).includes('076')?[i]:[])
 if(ii[0]!==0||!ii.every(i=>bueno(v[i]))){
  fuera.push({k,n076,primero:v[0],excepciones:ii.filter(i=>!bueno(v[i])).map(i=>v[i])})
  continue
 }
 assert.equal(ii.length,n076)
 const bloques=ii.map((i,m)=>analizar(v,i,ii[m+1]??v.length))
 admisibles.push({k,n076,bloques,antes:bloques.every(t=>t.g===3),despues:bloques.every(t=>t.h===3)})
}
function serie(a){
 const todos=a.flatMap(t=>t.bloques),conCopia=todos.filter(t=>t.rachas.length)
 return {n:a.length,antes:a.filter(t=>t.antes).length,despues:a.filter(t=>t.despues).length,
  bloques:todos.length,g3:todos.filter(t=>t.g===3).length,h3:todos.filter(t=>t.h===3).length,
  rachas:conCopia.flatMap(q=>q.rachas),conCopia:conCopia.length,soloZ:conCopia.filter(t=>t.rachas.length===1&&t.rachas[0].de===3&&t.rachas[0].hasta===t.g).length,
  excepciones:a.filter(t=>!t.despues).map(t=>t.k)}
}
const datos={sha256:b.sha256,simples:serie(admisibles.filter(t=>t.n076===1)),multiples:serie(admisibles.filter(t=>t.n076>1)),admisibles,fuera}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./puestoLocal.json'));console.log('OK puestoLocal')
}else console.log(JSON.stringify(datos))

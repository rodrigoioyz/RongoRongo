'use strict'
// B436. El numero de grupo # cuenta desde uno, tal como se registra en cada archivo.
const {leer,salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const T=JSON.parse(leer('tablets.json'))
assert.equal(Object.keys(T).length,13)
assert.ok(!T.I)
T.I=Object.fromEntries(leer('I.csv').split('\n').map(t=>t.split(',')))
assert.equal(Object.keys(T.I).length,14)
const fichas=[],descartes=[],mixtos=[],repetidos=[]
for(const [pieza,data]of Object.entries(T))for(const [id,linea]of Object.entries(data)){
 const serie=linea.replace(/\*$/,'').split('-')
 for(const [i,u]of serie.entries()){
  const grupo=u.trim().replace(/\d+/g,k=>String(+k)),dir=id+'#'+(i+1)
  const a=(grupo.match(/\d+/g)||[]).map(Number)
  if(!a.some(x=>x===1||x===11))continue
  if(!/^\d+[A-Za-z]*(?:[.:;]\d+[A-Za-z]*)*$/.test(grupo)||a.some(n=>!n||n===999)){
   descartes.push({dir,u});continue
  }
  if(a.includes(1)&&a.includes(11))mixtos.push({dir,u})
  if([1,11].some(x=>a.filter(y=>x===y).length>=2))repetidos.push({dir,u})
  const c=grupo.split(/([.:;])/)
  for(let j=0;j<c.length;j+=2){
   const x=a[j/2]
   if(![1,11].includes(x))continue
   const llave=c.map((s,k)=>k===j?'_':s).join('')
   fichas.push({pieza,dir,u,x,forma:c[j],parte:1+j/2,long:a.length,llave})
  }
 }
}
function analizar(l){
 const comp=l.filter(t=>t.long>1)
 function pares(relajar,soloBase){
  const gr=new Map()
  for(const t of comp){
   if(soloBase&&t.forma!==String(t.x))continue
   const llave=relajar?t.llave.replace(/[A-Za-z]+/g,''):t.llave
   if(!gr.has(llave))gr.set(llave,[])
   gr.get(llave).push(t)
  }
  return [...gr].flatMap(([llave,v])=>{
   const uno=v.filter(t=>t.x===1),once=v.filter(t=>t.x===11)
   if(!uno.length||!once.length)return []
   const local=[...new Set(uno.filter(t=>once.some(k=>k.pieza===t.pieza&&k.dir!==t.dir)).map(t=>t.pieza))]
   return [{llave,local,uno:uno.map(t=>t.dir),once:once.map(t=>t.dir)}]
  })
 }
 const resumen=[1,11].map(x=>{
  const p=l.filter(t=>t.x===x),q=p.filter(t=>t.long>1)
  return {x,n:p.length,variantes:tabla(p.map(t=>t.forma)),compuestos:q.length,iniciales:q.filter(t=>t.parte===1).length,finales:q.filter(t=>t.parte===t.long).length,soportes:tabla(q.map(t=>t.llave))}
 })
 return {resumen,exactos:pares(false,false),sinSufijoCentral:pares(false,true),sinLetras:pares(true,false)}
}
const datos=Object.fromEntries([['todos',fichas],['sinHPQ',fichas.filter(t=>!'HPQ'.includes(t.pieza))],['soloI',fichas.filter(t=>t.pieza==='I')],['sinI',fichas.filter(t=>t.pieza!=='I')]].map(([k,l])=>[k,analizar(l)]))
salida('soportesOnce',{fichas,descartes,mixtos,repetidos,datos})

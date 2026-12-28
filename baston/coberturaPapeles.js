// B126. node baston/coberturaPapeles.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const clave=t=>t.id+'#'+t.k
const limpias=base.limites.filter(estricta)
const trios=limpias.filter(t=>t.n===3)
const pares=limpias.filter(t=>t.n===4&&t.s[1]!==t.s[2]&&t.s[2]===t.s[3])
assert.equal(pares.length,6)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}


const b=require('./calibrarVoz.json')
const media=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(6):null
function resumen(filas){
 const tres=filas.filter(h=>h.v.every(v=>v!==null))
 const informes=filas.map(h=>h.v.filter(v=>v!==null).length)
 function porPuesto(j){
  const elegibles=filas.filter(h=>h.v[j]!==null)
  const puntuar=a=>{
   const d=new Map(a.map(h=>[h.s[j],h.v[j]]))
   return {n:a.length,tipos:d.size,porAparicion:media(a.map(h=>h.v[j])),porTipo:media([...d.values()])}
  }
  return {solo:puntuar(elegibles),juntos:puntuar(tres)}
 }
 const pares=[[0,1],[0,2],[1,2]].map(([i,j])=>{
  const q=filas.filter(t=>t.v[i]!==null&&t.v[j]!==null)
  return {i,j,n:q.length,dif:media(q.map(t=>t.v[i]-t.v[j]))}
 })
 return {n:filas.length,cobertura:censo(informes),todos:tres.length,puestos:[0,1,2].map(porPuesto),pares}
}
function comparar(modo,sin){
 const origen=trios.map(t=>{
  const s=t.s.map((g,j)=>{const n=num(g);if(!j&&sin)n.pop();return n.join('.')})
  const valores=key=>s.map(z=>b[key][modo].exterior[z]?.peso??null)
  return {id:clave(t),s,barra:!!t.impreso,D1:valores('D1'),D2:valores('D2')}
 })
 const conjunto=z=>origen.map(t=>({...t,v:z==='ambas'?t.D1.map((w,j)=>w===null||t.D2[j]===null?null:media([w,t.D2[j]])):t[z]}))
 const uno=z=>{const v=conjunto(z);return {total:resumen(v),barra:resumen(v.filter(t=>t.barra))}}
 return {D1:uno('D1'),D2:uno('D2'),ambas:uno('ambas'),origen}
}
const analisis=m=>({entero:comparar(m,false),base:comparar(m,true)})
salida('coberturaPapeles',{sha256:base.sha256,hashM:b.hashM,principal:analisis('principal'),ampliado:analisis('ampliado')})

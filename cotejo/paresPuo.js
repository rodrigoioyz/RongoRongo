'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B569. Regla de B568. Acertar todos los segmentos, no solo una vez en cada línea.
function medir(o){
 const L=capa(o),pares=new Map()
 for(const [i,{filas:f}] of L.entries())for(const [j,t] of f.entries()){
  const tokens=[...new Set(t.voz)].sort((a,b)=>a-b)
  for(const [k,x] of tokens.entries())for(const y of tokens.slice(k+1)){
   const llave=x+','+y
   if(!pares.has(llave))pares.set(llave,new Map())
   const p=pares.get(llave)
   if(!p.has(i))p.set(i,[])
   p.get(i).push(j)
  }
 }
 const retenidas=[...pares].filter(([,t])=>t.size>=6)
 const bandas=L.map(({g,filas:f})=>f.map((_,j)=>{
  const c=Math.floor((j+.5)*g.length/f.length)
  const ns=g.slice(Math.max(0,c-1),c+2).flat().filter(x=>x>0&&x<800)
  return new Set(ns.map(x=>Math.floor(x/100)))
 }))
 const resultados=Array.from({length:8},(_,b)=>{
  const comparacion=retenidas.map(([llave,porLinea])=>{
   const piezas=new Set(),lineas=[]
   let n=0,aciertos=0,producto=1
   for(const [i,js] of porLinea){
    const {id,filas:f}=L[i],m=f.length
    piezas.add(id[0])
    const cumple=(j,d)=>bandas[i][(j+d)%m].has(b)
    const favorables=f.reduce((t,_,d)=>t+Number(js.every(j=>cumple(j,d))),0)
    producto*=favorables/m
    n+=js.length
    aciertos+=js.filter(j=>cumple(j,0)).length
    lineas.push({id,m,favorables,W:js.map(j=>f[j].W)})
   }
   return {llave,n,aciertos,piezas:[...piezas].sort().join(''),producto,lineas}
  })
  function resumen(a){
   const completos=a.filter(p=>p.n===p.aciertos)
   return {comparaciones:a.length,n:completos.length,esperados:a.reduce((s,p)=>s+p.producto,0),
    posibles:a.filter(p=>p.producto>0).length,
    completos:completos.map(({llave,n,piezas,producto})=>({llave,n,piezas,producto}))}
  }
  return {b,todas:resumen(comparacion),cuatro:resumen(comparacion.filter(p=>p.piezas.length===4)),
   objetivo:b===5?comparacion.find(p=>p.llave==='196,287'):undefined}
 })
 const totales=['todas','cuatro'].map(tipo=>{
  const v=resultados.slice(1).map(t=>t[tipo])
  const sumar=clave=>v.reduce((s,p)=>s+p[clave],0)
  return {tipo,n:sumar('n'),esperados:sumar('esperados'),posibles:sumar('posibles'),
   comparaciones:sumar('comparaciones')}
 })
 return {parejas:pares.size,retenidas:retenidas.length,resultados,totales}
}
salida('paresPuo',{hash,datos:O.map(medir)})

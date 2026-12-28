// B217–B218 · node baston/siluetasEv7.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

function resultados(datos){

const suma=a=>a.reduce((t,x)=>t+x,0)
const media=a=>suma(a)/a.length
const dot=(a,b)=>suma(a.map((x,i)=>x*b[i]))
const cos=(a,b)=>dot(a,b)/Math.sqrt(dot(a,a)*dot(b,b))
function elegir(a,k){
 if(!k)return [[]]
 if(a.length<k)return []
 return a.flatMap((x,i)=>elegir(a.slice(i+1),k-1).map(y=>[x,...y]))
}
const tasa=[9,21,25,27]
function test(borde,u,sin=0){
 const casos=datos.medidas.filter(x=>x.borde===borde&&!(sin===-1?[9,27]:[sin]).includes(x.g))
 const v=new Map(casos.map(t=>{
  assert.equal(suma(t.n),t.w*t.h)
  assert(t.n.length===112&&t.n.every(z=>z>0))
  return [t.g,t[u].map((q,j)=>q/t.n[j])]
 }))
 const gs=[...v.keys()].filter(g=>g!==10)
 const t=gs.filter(g=>tasa.includes(g))
 const pares=elegir(gs,2).map(([a,b])=>({a,b,s:cos(v.get(a),v.get(b)),dx:Math.abs(casos.find(z=>z.g===a).x-casos.find(z=>z.g===b).x)}))
 function evaluar(ts){
  const grupos=[[],[],[]]
  for(const p of pares)grupos[Number(ts.includes(p.a))+Number(ts.includes(p.b))].push(p.s)
  const [resto,cruzada,interna]=grupos.map(media)
  return {ts,interna,cruzada,resto,d:interna-cruzada}
 }
 const base=evaluar(t),r=elegir(gs,t.length).map(evaluar)
 const mayores=r.filter(x=>x.d>base.d+1e-10).length
 const iguales=r.filter(x=>Math.abs(x.d-base.d)<=1e-10).length
 const vecinos=[...v.keys()].map(g=>{
  const [p,q]=gs.filter(x=>x!==g).map(x=>[x,cos(v.get(x),v.get(g))]).sort((x,y)=>y[1]-x[1])
  return {g,p:p[0],s:p[1],ventaja:p[1]-q[1],igual:g===10?null:tasa.includes(g)===tasa.includes(p[0])}
 })
 const centrar=a=>a.map(x=>x-media(a))
 const correlacion=cos(centrar(pares.map(p=>p.dx)),centrar(pares.map(p=>p.s)))
 return {borde,u,sin,base,mayores,iguales,total:r.length,aciertos:vecinos.filter(q=>q.igual).length,correlacion,
 ...(!sin?{vecinos}:{}),...(!sin&&borde===0&&u==='b'?{pares,contrastes:r}:{} )}
}
const rejillas=[0,-1,1].flatMap(x=>['b','a','c'].map(y=>test(x,y)))
const quitar=rejillas[0].vecinos.filter(x=>x.g!==10).map(x=>test(0,'b',x.g))
// Control posterior. Se retiran a la vez los dos extremos que son vecinos mutuos.
const sinExtremos=test(0,'b',-1)
return {huella:datos.huella,rejillas,quitar,sinExtremos}
}
module.exports=resultados
if(require.main===module){
 const d=require('./medidasEv7.json')
 assert.equal(d.huella,'ccc6c1bdc63203a947b09d989388aa4520e518057476bee200f64b98cfb7db33')
 salida('siluetasEv7',resultados(d))
}

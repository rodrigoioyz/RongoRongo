// B143. node baston/omitirY.js I.csv [--verificar]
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


function calcular(numeros){
 const conv=g=>numeros?num(g).join('.'):g
 const formas=t=>({id:t.id,ref:clave(t),s:t.s.map(conv),sig:conv(t.x),barra:t.m,impresa:t.impreso})
 const breves=limpias.filter(t=>t.n===2).map(formas)
 function opciones(t){return breves.filter(u=>t.id!==u.id&&t.s[0]===u.s[0])}
 function registro(t){
  const [x,y,z]=t.s
  const opc=opciones(t),matches=opc.filter(u=>u.s[1]===z)
  return {...t,n:opc.length,matches:conContinuacion(matches,t)}
 }
 function conContinuacion(a,t){return a.map(u=>({...u,continuacion:u.sig===t.sig}))}
 const largas=trios.map(formas)
 const validas=largas.filter(t=>t.s[1]!==t.s[2]).map(registro)
 const posibles=validas.filter(t=>t.n)
 const casos=posibles.filter(u=>u.matches.length)
 const duplas=pares.map(formas).filter(t=>t.s[1]!==t.s[2]).map(registro)
 let dist=[1n]
 const giros={}
 for(const id of new Set(largas.map(t=>t.id))){
  const a=largas.filter(t=>t.id===id),b=a.map(t=>new Set(opciones(t).map(u=>u.s[1])))
  const vueltas=a.map((_,k)=>a.filter((t,i)=>{
   const z=a[(i+k)%a.length].s[2]
   return t.s[1]!==z&&b[i].has(z)
  }).length)
  giros[id]=vueltas
  const n=Array(dist.length+Math.max(...vueltas)).fill(0n)
  for(const v of vueltas)dist.forEach((x,i)=>n[i+v]+=x)
  dist=n
 }
 assert.equal(Object.values(giros).reduce((n,g)=>n+g[0],0),casos.length)
 const sum=s=>s.reduce((a,b)=>a+b,0n)
 const total=sum(dist),cola=sum(dist.slice(casos.length))
 const formasN=a=>new Set(a.map(t=>t.s.join(' '))).size
 const resumen={breves:breves.length,distintos:validas.length,formas:formasN(validas),oportunidades:posibles.length,formasO:formasN(posibles),n:casos.length,formasN:formasN(casos),sig:casos.filter(t=>t.matches.some(q=>q.continuacion)).length,par:duplas.filter(t=>t.matches.length).length}
 return {resumen,casos,duplas,oportunidades:posibles.map(u=>u.ref),giros,distribucion:dist.map(String),total:String(total),cola:String(cola),p:Number(cola)/Number(total),esperado:dist.reduce((a,b,i)=>a+i*Number(b)/Number(total),0)}
}
salida('omitirY',{sha256:base.sha256,literal:calcular(false),numeros:calcular(true)})

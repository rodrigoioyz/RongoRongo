// B114. node baston/enumeraciones.js I.csv [--verificar]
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

function medir(numeros){
 const conv=s=>numeros?num(s).join('.'):s
 const campos=n=>limpias.filter(t=>t.n===n).map(t=>({k:clave(t),l:t.id,barra:!!t.impreso,s:t.s,v:t.s.map(conv)}))
 const T=campos(3),Q=campos(4),P=campos(5),S=campos(6)
 const tot=a=>[a.length,a.filter(t=>t.barra).length]
 const letras=s=>s.split(/[.:]/)
 const distintos=Q.filter(t=>t.v[2]!==t.v[3]).map(t=>{
  const [x,y,a,b]=t.v
  const z=T.filter(u=>u.l!==t.l)
  function busca(d,estricto){return z.filter(u=>u.v[2]===d&&(!estricto||u.v[0]===x&&u.v[1]===y)).map(u=>u.k)}
  const A=letras(a),B=letras(b),cabe=A.length>1&&B.length>1
  return {...t,mismaXY:z.filter(u=>u.v[0]===x&&u.v[1]===y).map(u=>u.k),interfiere:y===a||y===b,ambosCompuestos:cabe,introductor:cabe&&A[0]===B[0]&&A.slice(1).join('.')!==B.slice(1).join('.'),
   exacto:[busca(a,true),busca(b,true)],libre:[busca(a,false),busca(b,false)]}
 })
 const centro=P.filter(t=>t.v[2]!==t.v[4]).map(t=>({...t,mismoC:P.filter(u=>u.l!==t.l&&u.v[2]!==u.v[4]&&u.v[3]===t.v[3]).map(u=>u.k)}))
 const dobles=S.filter(t=>t.v[3]!==t.v[5]).map(t=>({...t,mismaC:t.v[2]===t.v[4]}))
 const si=(a,f)=>tot(a.filter(f))
 const resumen={cuatro:tot(Q),distintos:tot(distintos),interfiere:si(distintos,q=>q.interfiere),
  oportunidadXY:si(distintos,q=>q.mismaXY.length),unaExacta:si(distintos,q=>q.exacto.some(z=>z.length)),ambasExactas:si(distintos,q=>q.exacto.every(z=>z.length)),
  ambasLibres:si(distintos,q=>q.libre.every(z=>z.length)),ambasComplejas:si(distintos,q=>q.ambosCompuestos),
  conPrefijo:si(distintos,q=>q.introductor),cinco:tot(P),centro:tot(centro),mismoC:si(centro,q=>q.mismoC.length),
  seis:tot(S),dobles:tot(dobles),introductor:si(dobles,q=>q.mismaC)}
 return {resumen,distintos,centro,dobles}
}
salida('enumeraciones',{sha256:base.sha256,literal:medir(false),numerica:medir(true)})

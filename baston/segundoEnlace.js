// B106. node baston/segundoEnlace.js I.csv [--verificar]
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

function extraer(t){
 const [X,Y,Z]=t.s.map(num)
 const izquierda=Y.at(-1),derecha=Z[0]
 const sufijo=Y.length>1?[izquierda]:[],prefijo=Z.length>1?[derecha]:[]
 const dentro=[...new Set(t.s.slice(1).flatMap(num))]
 return {id:clave(t),s:t.s,barraComun:!!t.impreso,izquierda:[izquierda],derecha:[derecha],sufijo,prefijo,
  union:[...new Set([izquierda,derecha])],soloAnadidos:[...new Set(sufijo.concat(prefijo))],dentro,
  soloDosSimples:Y.length===1&&Z.length===1}
}
const modos=['izquierda','derecha','sufijo','prefijo','union','soloAnadidos','dentro']
function serie(a){
 const respuesta={}
 for(const m of modos){
  const c=censo(a.flatMap(t=>t[m]))
  const max=Math.max(0,...Object.values(c)),ganan=Object.keys(c).filter(k=>c[k]===max)
  const faltan=Object.fromEntries(ganan.map(g=>[g,a.filter(t=>!t[m].includes(g)).map(t=>t.id)]))
  respuesta[m]={max,ganan,faltan,c}
 }
 return {N:a.length,sinAnadidos:a.filter(t=>t.soloDosSimples).length,respuesta}
}
const T=trios.map(extraer),P=pares.map(extraer)
// Sensibilidad: no imponer la exclusión de 076 a los interiores.
const control=base.limites.filter(t=>t.n===3&&ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(cierto)).map(extraer)
const datos={sha256:base.sha256,control:serie(control),interiores076:control.filter(t=>t.dentro.includes('076')),trios:serie(T),conBarra:serie(T.filter(t=>t.barraComun)),resto:serie(T.filter(t=>!t.barraComun)),pares:serie(P),T,P}
salida('segundoEnlace',datos)

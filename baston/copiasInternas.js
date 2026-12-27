// B108. node baston/copiasInternas.js I.csv [--verificar]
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

const tipos=['AA','AAB','ABB','ABAB']
const rotulo=(a)=>{
 const [x,y,z,w]=a
 if(a.length===2&&x===y)return 'AA'
 if(a.length===3&&x===y&&y!==z)return 'AAB'
 if(a.length===3&&x!==y&&y===z)return 'ABB'
 if(a.length===4&&x!==y&&x===z&&y===w)return 'ABAB'
 if(a.some((x,i)=>x===a[i+1]||x===a[i+2]&&a[i+1]===a[i+3]))return 'otra'
 return '-'
}
function serie(j,numeros){
 const fichas=trios.map(t=>{
  const campo=t.s[j],a=campo.split(/[.:]/)
  assert.ok(a.every(x=>/^[a-zA-Z]*\d{3}[a-zA-Z]*$/.test(x)))
  if(!j)assert.ok(num(a.pop())[0]==='076')
  const datos=numeros?a.flatMap(num):a
  return {id:clave(t),r:t.id,barra:!!t.impreso,campo,datos,tipo:rotulo(datos)}
 })
 function contar(a){return {n:a.length,oportunidades:a.filter(q=>q.datos.length>1).length,
   largos:censo(a.map(q=>q.datos.length)),tipos:censo(a.map(q=>q.tipo))}}
 const casos=fichas.filter(q=>q.tipo!=='-').map(q=>{
  const {datos:a,tipo:t}=q
  if(!tipos.includes(t))return q
  const base=t==='AA'?[a[0]]:t==='ABB'?[a[0],a[1]]:t==='AAB'?[a[0],a[2]]:[a[0],a[1]]
  const fuera=fichas.filter(o=>o.r!==q.r&&o.tipo==='-')
  const buscar=b=>fuera.filter(o=>o.datos.join('.')===b.join('.')).map(o=>o.id)
  return {...q,base,sinCopia:buscar(base),sueltos:Object.fromEntries([...new Set(a)].map(v=>[v,buscar([v])]))}
 })
 return {total:contar(fichas),conBarra:contar(fichas.filter(q=>q.barra)),sinBarra:contar(fichas.filter(q=>!q.barra)),casos}
}
const matriz=m=>Object.fromEntries(['X','Y','Z'].map((p,j)=>[p,serie(j,m)]))
salida('copiasInternas',{sha256:base.sha256,literal:matriz(false),numerica:matriz(true)})

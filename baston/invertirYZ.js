// B156. node baston/invertirYZ.js I.csv [--verificar]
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


const {lista}=require('./clasesYZ.js')
const marcos=new Set(require('./cotejoClases.json').datos.filter(t=>t.marco).map(t=>t.ref))
const prefijos=new Map(trios.map(t=>[clave(t),t.s[0]]))
function buscar(a,simple=false){
 const ind=new Map(),pares=new Map(),conv=t=>simple?num(prefijos.get(t.ref)).join('.'):prefijos.get(t.ref)
 for(const t of a){
  const {y,z}=t
  if(y===z)continue
  const k=y+'|'+z,inverso=z+'|'+y
  for(const u of ind.get(inverso)||[]){
   if(t.id===u.id||conv(t)===conv(u))continue
   const par=[y,z].sort().join('|')
   if(!pares.has(par))pares.set(par,[])
   pares.get(par).push({refs:[u.ref,t.ref],x:[conv(u),conv(t)]})
  }
  if(!ind.has(k))ind.set(k,[])
  ind.get(k).push(t)
 }
 return Object.fromEntries(pares)
}
function detalle(a,simple){
 const m=new Map(trios.map(t=>[clave(t),t.x]))
 const z=buscar(a,simple)
 const f=x=>simple?num(x).join('.'):x
 for(const ar of Object.values(z))for(const q of ar){
  q.sig=q.refs.map(r=>f(m.get(r)))
  q.mismo=q.sig[0]===q.sig[1]
  q.marco=q.refs.every(r=>marcos.has(r))
 }
 return z
}

const a=lista(trios)
const semilla=27122026
let estado=semilla
function azar(n){
 const limite=Math.floor(4294967296/n)*n
 for(;;){
  estado=(estado+0x6D2B79F5)>>>0
  let t=estado
  t=Math.imul(t^t>>>15,t|1)
  t^=t+Math.imul(t^t>>>7,t|61)
  const r=(t^t>>>14)>>>0
  if(r<limite)return r%n
 }
}
const lineas=[...new Set(a.map(q=>q.id))].map(id=>a.filter(q=>q.id===id))
function cambiar(f){
 const z=f.map(t=>t.z)
 for(let r=0;r<10000;r++){
  for(let i=z.length-1;i>0;i--){
   const j=azar(i+1); [z[i],z[j]]=[z[j],z[i]]
  }
  if(f.every((u,i)=>u.y!==z[i]))return f.map((u,i)=>({...u,z:z[i]}))
 }
 throw Error('Sin permutación admisible')
}

function contar(v){const llaves=Object.keys(v);return [llaves.length,llaves.filter(t=>t!=='071|600').length]}
const literal=detalle(a,false),numerica=detalle(lista(trios,true),true)
const observados=contar(literal),reps=[]
for(let i=0;i<999;i++)reps.push(contar(buscar(lineas.flatMap(cambiar))))
const control=observados.map((n,i)=>{
 const ns=reps.map(q=>q[i])
 const altos=ns.filter(x=>x>=n).length
 return {n,media:ns.reduce((a,b)=>a+b,0)/ns.length,altos,p:(altos+1)/1000,distribucion:censo(ns)}
})
salida('invertirYZ',{sha256:base.sha256,literal,numerica,control,semilla})

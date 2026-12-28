// B150. node baston/calibrarClases.js I.csv [--verificar]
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


const {lista,resolver}=require('./clasesYZ.js')
const a=lista(trios),b=require('./clasesYZ.json').literal.todos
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
assert.equal(resolver(a).minimo,b.minimo)
const valores=[],anchos=[]
for(let i=0;i<999;i++){
 const q=lineas.flatMap(cambiar)
 const {minimo,ancho}=resolver(q)
 valores.push(minimo);anchos.push(ancho)
}
const orden=valores.slice().sort((a,b)=>a-b),cola=valores.filter(x=>x<=b.minimo).length
const media=valores.reduce((x,y)=>x+y,0)/valores.length
salida('calibrarClases',{sha256:base.sha256,semilla,observado:b.minimo,n:valores.length,media,central:[orden[24],orden[499],orden[974]],cola,p:(cola+1)/1000,distribucion:censo(valores),anchoMax:Math.max(...anchos),valores})

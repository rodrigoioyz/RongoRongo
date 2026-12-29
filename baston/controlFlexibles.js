// B159. node baston/controlFlexibles.js I.csv [--verificar]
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

// B159. Una celda empaqueta 4 * coste + máscara de tipos forzados (070,090).
// Al sumar costes se reúnen los forzados. Al empatar se conserva la intersección.
function flexible(a){
 const prohibido=4*(2*a.length+1)
 let factores=a.map(({y,z})=>{assert.notEqual(y,z);return {n:[y,z],v:[prohibido,0,0,0,prohibido,0,0,0,0]}})
 const todos=[...new Set(a.flatMap(t=>[t.y,t.z]))].sort(),pendientes=new Set(todos)
 let ancho=0
 while(pendientes.size){
  const vecinos=new Map([...pendientes].map(n=>[n,new Set()]))
  for(const {n} of factores)for(const t of n)for(const u of n)if(t!==u)vecinos.get(t).add(u)
  let h,min=Infinity
  for(const u of pendientes){
   const v=vecinos.get(u)
   let f=0
   for(const a of v)for(const b of v)if(a<b&&!vecinos.get(a).has(b))f++
   const valor=f*(todos.length+1)+v.size
   if(valor<min){h=u;min=valor}
  }
  const n=[...vecinos.get(h)].sort()
  assert(n.length<=10)
  ancho=Math.max(ancho,n.length)
  const usados=factores.filter(u=>u.n.includes(h)).map(t=>({v:t.v,b:t.n.map(x=>x===h?0:3**n.indexOf(x)),paso:3**t.n.indexOf(h)}))
  factores=factores.filter(u=>!u.n.includes(h))
  const v=[]
  const bit=h==='070'?1:h==='090'?2:0
  for(let j=0;j<3**n.length;j++){
   let c=[0,0,4+bit]
   for(const {v:w,b,paso} of usados){
    let pos=0
    for(let l=0,o=1;l<b.length;l++,o*=3)if(b[l])pos+=Math.floor(j/b[l])%3*o
    for(let i=0;i<3;i++){
     const t=w[pos+i*paso]
     c[i]=((c[i]&~3)+(t&~3))|((c[i]|t)&3)
    }
   }
   let minimo=Math.min(...c)&~3,mask=3
   for(const t of c)if((t&~3)===minimo)mask&=t
   v.push(minimo|mask)
  }
  factores.push({n,v});pendientes.delete(h)
 }
 const minimo=factores.reduce((s,t)=>s+(t.v[0]>>2),0)
 const mask=factores.reduce((s,t)=>s|(3&t.v[0]),0)
 return {minimo,mask,ancho}
}
const info=require('./clasesFlexibles.json')
function controlar(d,q){
 const r=flexible(d)
 assert.equal(r.minimo,q.minimo)
 assert.equal(r.mask,Number(q.necesarios.includes('070'))+2*Number(q.necesarios.includes('090')))
 return r
}
const observado=controlar(a,info.todos)
for(const q of info.quitar)controlar(a.filter(t=>t.id!==q.id),q)
const marcos=new Set(require('./cotejoClases.json').datos.filter(t=>t.marco).map(t=>t.ref))
controlar(a.filter(t=>marcos.has(t.ref)),info.marco)
const valores=[]
for(let i=0;i<999;i++)valores.push(flexible(lineas.flatMap(cambiar)))
const cuenta=f=>valores.filter(f).length
const cola=cuenta(t=>t.minimo<=observado.minimo)
salida('controlFlexibles',{sha256:base.sha256,semilla,observado,n:valores.length,cola,p:(cola+1)/(valores.length+1),
 media:valores.reduce((s,t)=>s+t.minimo,0)/valores.length,dist:censo(valores.map(t=>t.minimo)),
 f070:cuenta(t=>t.mask&1),f090:cuenta(t=>t.mask&2),ambos:cuenta(t=>t.mask===3),valores})

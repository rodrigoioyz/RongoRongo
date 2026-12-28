// B158. node baston/clasesFlexibles.js I.csv [--verificar]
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


const cotejo=require('./cotejoClases.json').datos
assert.deepEqual(cotejo.map(t=>[t.ref,t.s]),trios.map(t=>[clave(t),t.s]))
// Los estados libres designan tipos gráficos que podrían cambiar de clase
// en cada aparición. Cortar un ciclo impar obliga a liberar un vértice suyo.
function resolver(aristas){
 const adj=new Map()
 for(const [u,v] of aristas)for(const [i,j] of [[u,v],[v,u]]){
  if(!adj.has(i))adj.set(i,new Set())
  adj.get(i).add(j)
 }
 const orden=[...adj.keys()].sort((a,b)=>adj.get(b).size-adj.get(a).size)
 function bicolor(libres){
  const color=new Map(),prev=new Map()
  for(const u of orden){
   if(color.has(u)||libres.has(u))continue
   const cola=[u]
   color.set(u,0)
   for(const a of cola)for(const b of adj.get(a)){
    if(libres.has(b))continue
    if(!color.has(b)){
     color.set(b,1-color.get(a));prev.set(b,a);cola.push(b)
    }else if(color.get(b)===color.get(a)){
     const camino=q=>{const r=[];while(q!==undefined){r.push(q);q=prev.get(q)}return r}
     const i=camino(a),j=camino(b)
     while(i.length>1&&j.length>1&&i.at(-2)===j.at(-2)){i.pop();j.pop()}
     assert.equal(i.at(-1),j.pop())
     const ciclo=i.concat(j.reverse())
     assert.equal(ciclo.length%2,1)
     assert(ciclo.every((q,k)=>adj.get(q).has(ciclo[(k+1)%ciclo.length])))
     return {ciclo}
    }
   }
  }
  for(const [y,z] of aristas)if(!libres.has(y)&&!libres.has(z))assert.notEqual(color.get(y),color.get(z))
  return {color}
 }
 let n=0,sol=[]
 for(;;n++){
  const visitado=new Set()
  function rama(arr){
   const clave=JSON.stringify(arr)
   if(visitado.has(clave))return
   visitado.add(clave)
   const {ciclo}=bicolor(new Set(arr))
   if(!ciclo)sol.push(arr)
   else if(arr.length<n)for(const q of ciclo)rama([...arr,q].sort())
  }
  rama([])
  if(sol.length)break
 }
 const necesarios=sol[0].filter(q=>sol.every(a=>a.includes(q)))
 const todas=[...new Set(sol.flat())].sort()
 const cubren=sol.map(a=>aristas.filter(([y,z])=>a.includes(y)||a.includes(z)).length)
 const ejemplo=sol[cubren.indexOf(Math.min(...cubren))]
 const {color}=bicolor(new Set(ejemplo))
 return {n:aristas.length,minimo:n,necesarios,todas,numero:sol.length,cobertura:[Math.min(...cubren),Math.max(...cubren)],ejemplo,
  clase0:[...color].filter(t=>t[1]===0).map(t=>t[0]).sort(),clase1:[...color].filter(t=>t[1]===1).map(t=>t[0]).sort(),sol}
}
// Verificación independiente por enumeración ternaria, los 64 grafos de cuatro vértices.
for(let m=0;m<64;m++){
 const es=['ab','ac','ad','bc','bd','cd'].filter((_,i)=>m>>i&1).map(s=>[...s])
 const ok=new Set()
 let minimo=5
 for(let k=0;k<81;k++){
  const c=Object.fromEntries([...'abcd'].map((a,i)=>[a,Math.floor(k/3**i)%3]))
  if(es.some(([a,b])=>c[a]!==2&&c[a]===c[b]))continue
  const libres=[...'abcd'].filter(a=>c[a]===2)
  if(libres.length<minimo){minimo=libres.length;ok.clear()}
  if(libres.length===minimo)ok.add(libres.join(''))
 }
 assert.deepEqual(new Set(resolver(es).sol.map(a=>a.join(''))),ok)
}
const lista=f=>f.map(t=>t.s.slice(1))
const todos=resolver(lista(cotejo)),marco=resolver(lista(cotejo.filter(t=>t.marco)))
const quitar=[...new Set(cotejo.map(t=>t.ref.split('#')[0]))].map(id=>{
 const {minimo,necesarios,numero}=resolver(lista(cotejo.filter(t=>!t.ref.startsWith(id+'#'))))
 return {id,minimo,necesarios,numero}
})
salida('clasesFlexibles',{sha256:base.sha256,todos,marco,quitar})

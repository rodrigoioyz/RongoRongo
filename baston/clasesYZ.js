// B147. node baston/clasesYZ.js I.csv [--verificar]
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


const uno=t=>[6,7,8,9,10,11].includes(Number(t.id.slice(1)))
function lista(datos,numeros=false){
 const conv=g=>numeros?num(g).join('.'):g
 return datos.map(t=>({ref:clave(t),id:t.id,y:conv(t.s[1]),z:conv(t.s[2])}))
}
// Eliminación exacta de variables binarias. Cada pareja cuesta uno si sus clases coinciden.
// Una tabla guarda el coste mínimo al fijar los vecinos que aún faltan por resolver.
function resolver(a){
 let factores=a.map(({y,z})=>y===z?{n:[y],v:[1,1]}:{n:[y,z],v:[1,0,0,1]})
 const todos=[...new Set(a.flatMap(t=>[t.y,t.z]))].sort(),pendientes=new Set(todos),pila=[]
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
  assert(n.length<24)
  ancho=Math.max(ancho,n.length)
  const usados=factores.filter(u=>u.n.includes(h)).map(t=>({v:t.v,b:t.n.map(x=>x===h?0:1<<n.indexOf(x))}))
  factores=factores.filter(u=>!u.n.includes(h))
  const v=[],op=[]
  for(let j=0;j<(1<<n.length);j++){
   let c0=0,c1=0
   for(const {v:w,b} of usados){
    let pos=0,bit=0
    for(let l=0;l<b.length;l++){
     if(!b[l])bit=1<<l
     else if(b[l]&j)pos|=1<<l
    }
    c0+=w[pos];c1+=w[pos+bit]
   }
   v.push(Math.min(c0,c1));op.push(+(c1<c0))
  }
  factores.push({n,v});pila.push({h,n,op});pendientes.delete(h)
 }
 const minimo=factores.reduce((x,f)=>x+f.v[0],0)
 const valor={}
 for(const {h,n,op} of pila.reverse())valor[h]=op[n.reduce((j,x,i)=>j+(valor[x]<<i),0)]
 const excepciones=a.filter(t=>valor[t.y]===valor[t.z]).map(t=>t.ref)
 assert.equal(excepciones.length,minimo)
 return {n:a.length,signos:todos.length,ancho,minimo,excepciones,grupo0:todos.filter(x=>!valor[x]),grupo1:todos.filter(x=>valor[x])}
}
const key=(a,b)=>[a,b].sort().join('|')
function conflictos(a){
 const mapa=new Map()
 for(const u of a){
  const k=key(u.y,u.z)
  if(!mapa.has(k))mapa.set(k,[])
  mapa.get(k).push(u)
 }
 const codigos=[...new Set(a.flatMap(t=>[t.y,t.z]))].sort()
 const triangulos=[]
 for(const x of codigos)for(const y of codigos){
  if(x>=y||!mapa.has(key(x,y)))continue
  for(const z of codigos){
   if(y>=z||!mapa.has(key(y,z))||!mapa.has(key(z,x)))continue
   const lados=[key(x,y),key(y,z),key(z,x)],ejemplos=[]
   for(const u of mapa.get(lados[0]))for(const v of mapa.get(lados[1]))for(const w of mapa.get(lados[2])){
    const t=[u,v,w],lineas=new Set(t.map(r=>r.id)).size
    ejemplos.push({lineas,refs:t.map(r=>r.ref)})
   }
   ejemplos.sort((u,v)=>v.lineas-u.lineas)
   triangulos.push({signos:[x,y,z],lados,ejemplos})
  }
 }
 const disjuntos=[],vistos=new Set()
 const varios=triangulos.filter(t=>t.ejemplos[0].lineas===3)
 for(const t of [...varios,...triangulos]){
  if(t.lados.some(x=>vistos.has(x)))continue
  t.lados.forEach(x=>vistos.add(x));disjuntos.push(t.signos)
 }
 return {triangulos,tresLineas:varios.length,disjuntos}
}
function comprobar(){
 for(let e=0;e<64;e++){
  const a=['ab','ac','ad','bc','bd','cd'].flatMap(([y,z],i)=>e&(1<<i)?[{y,z,ref:i}]:[])
  const brute=Math.min(...Array.from({length:16},(_,u)=>a.filter(({y,z})=>((u>>'abcd'.indexOf(y))&1)===((u>>'abcd'.indexOf(z))&1)).length))
  assert.equal(resolver(a).minimo,brute)
 }
 assert.equal(resolver([{ref:1,y:'p',z:'p'}]).minimo,1)
}
function medir(datos,numeros){
 const a=lista(datos,numeros),b=resolver(a),c=conflictos(a)
 assert(b.minimo>=c.disjuntos.length)
 return {...b,...c}
}
function estudio(numeros){
 return Object.fromEntries(Object.entries({todos:trios,primera:trios.filter(uno),segunda:trios.filter(t=>!uno(t)),barra:trios.filter(t=>t.impreso)}).map(([k,a])=>[k,medir(a,numeros)]))
}
if(require.main===module){
 comprobar()
 salida('clasesYZ',{sha256:base.sha256,literal:estudio(false),numerica:estudio(true)})
}
module.exports={lista,resolver,conflictos,uno}

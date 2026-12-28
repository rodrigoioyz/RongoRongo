// B155. node baston/nombresExclusivos.js I.csv [--verificar]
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
const acuerdo=require('./cotejoClases.json').datos
const conjunta=new Set(acuerdo.filter(t=>t.marco).map(t=>t.ref))
function unaDireccion(a,h,k){
 const grupos=[...new Set(a.map(t=>t[h]))].sort().map(x=>{
  const items=a.filter(t=>t[h]===x)
  const otros=censo(items.map(t=>t[k]))
  const max=Math.max(...Object.values(otros))
  return {x,ref:items.map(t=>t.ref),lineas:new Set(items.map(t=>t.id)).size,n:items.length,otros,max,faltan:items.length-max}
 })
 const recurrentes=grupos.filter(u=>u.n>=2),varias=recurrentes.filter(u=>u.lineas>=2)
 const estable=v=>v.filter(t=>t.faltan===0).length
 return {tipos:grupos.length,unicos:grupos.length-recurrentes.length,recurrentes:recurrentes.length,estables:estable(recurrentes),
  enVarias:varias.length,establesVarias:estable(varias),faltan:grupos.reduce((s,u)=>s+u.faltan,0),grupos}
}
// Emparejamiento de peso máximo. Minimizar costes negativos por el algoritmo húngaro.
// El certificado dual acota todos los emparejamientos, incluidas las filas de relleno.
function alias(a){
 const izq=[...new Set(a.map(t=>t.y))].sort(),der=[...new Set(a.map(t=>t.z))].sort()
 const n=Math.max(izq.length,der.length),c=Array.from({length:n+1},()=>Array(n+1).fill(0))
 for(const t of a)c[1+izq.indexOf(t.y)][1+der.indexOf(t.z)]--
 const vector=()=>Array(n+1).fill(0)
 const u=vector(),v=vector(),p=vector(),via=vector()
 for(let i=1;i<=n;i++){
  p[0]=i
  const min=Array(n+1).fill(Infinity),usado=vector()
  let j=0
  do{
   usado[j]=1
   const h=p[j]
   let paso=Infinity,sig=0
   for(let k=1;k<=n;k++)if(!usado[k]){
    const z=c[h][k]-u[h]-v[k]
    if(z<min[k]){min[k]=z;via[k]=j}
    if(min[k]<paso){paso=min[k];sig=k}
   }
   for(let k=0;k<=n;k++){
    if(usado[k]){u[p[k]]+=paso;v[k]-=paso}
    else min[k]-=paso
   }
   j=sig
  }while(p[j]!==0)
  do{const s=via[j];p[j]=p[s];j=s}while(j!==0)
 }
 assert.equal(new Set(p.slice(1)).size,n)
 const pares=[]
 for(let j=1;j<=n;j++){
  for(let i=1;i<=n;i++)assert(u[i]+v[j]<=c[i][j])
  assert.equal(u[p[j]]+v[j],c[p[j]][j])
  if(c[p[j]][j]<0)pares.push({y:izq[p[j]-1],z:der[j-1],n:-c[p[j]][j]})
 }
 const caben=pares.reduce((s,t)=>s+t.n,0)
 assert.equal(caben,-u.slice(1).concat(v.slice(1)).reduce((s,t)=>s+t,0))
 return {caben,faltan:a.length-caben,pares}
}
function probar(ts,simple){
 const a=lista(ts,simple),porY=unaDireccion(a,'y','z'),porZ=unaDireccion(a,'z','y'),doble=alias(a)
 assert(doble.faltan>=Math.max(porY.faltan,porZ.faltan))
 return {n:a.length,porY,porZ,doble}
}
assert.equal(alias([['a','c'],['a','c'],['a','d'],['b','c'],['b','d']].map(([y,z])=>({y,z}))).caben,3)
salida('nombresExclusivos',{sha256:base.sha256,literal:probar(trios,false),numerica:probar(trios,true),comunes:probar(trios.filter(t=>conjunta.has(clave(t))),false)})

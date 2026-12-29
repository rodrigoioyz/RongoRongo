// B163. node baston/asimetriaNoventa.js I.csv [--verificar]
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


const co=require('./cotejoClases.json').datos
assert.deepEqual(co.map(t=>t.ref),trios.map(clave))
const lineas=base.lineas.map(t=>t.id)
assert.equal(lineas.length,14)
function medir(a,conLetras){
 const graf=s=>conLetras?s:num(s).join('.')
 const N=1<<lineas.length
 const cuentas=new Map()
 for(const t of a)for(let i=1;i<=2;i++){
  const s=graf(t.s[i])
  if(!cuentas.has(s))cuentas.set(s,{s,y:0,z:0,aportes:lineas.map(()=>0)})
  const q=cuentas.get(s)
  q[i===1?'y':'z']++;q.aportes[lineas.indexOf(t.id)]+=i===1?-1:1
 }
 const minP=new Uint32Array(N).fill(N)
 const tipos=[...cuentas.values()]
 for(const q of tipos){
  const ds=Int16Array.from(q.aportes)
  const dif=new Uint16Array(N),hist=new Uint32Array(a.length+1)
  for(let i=0;i<N;i++){
   let z=0
   for(let j=0;j<ds.length;j++)z+=i&(1<<j)?-ds[j]:ds[j]
   dif[i]=Math.abs(z);hist[dif[i]]++
  }
  for(let j=a.length;j>0;j--)hist[j-1]+=hist[j]
  for(let i=0;i<N;i++)if(hist[dif[i]]<minP[i])minP[i]=hist[dif[i]]
  assert.equal(hist[0],N)
  assert.equal(dif[0],Math.abs(q.z-q.y))
  q.activas=ds.filter(x=>x!==0).length
  q.cola=hist[dif[0]];q.p=q.cola/N
 }
 for(const q of tipos){
  q.global=minP.filter(t=>t<=q.cola).length/N
  assert(q.global>=q.p)
 }
 tipos.sort((a,b)=>a.p-b.p||a.s.localeCompare(b.s))
 return {n:a.length,N,total:tipos.length,tipos}
}
const f=trios.filter((t,i)=>co[i].marco)
const r={literal:medir(trios,true),numeros:medir(trios,false),marco:medir(f,true),marcoN:medir(f,false)}
salida('asimetriaNoventa',{sha256:base.sha256,lineas,...r})
// B134. node baston/versosSeguidos.js I.csv [--verificar]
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


const roles=['XYZ','XZY','YXZ','YZX','ZXY','ZYX']
function evaluar(a){
 const distintas=a=>new Set(a).size
 const queda=roles.map(orden=>{
  const [i,j,k]=[...orden].map(letra=>'XYZ'.indexOf(letra))
  const [u,v,w,t]=a.map(r=>[r[i],r[j],r[k]])
  const retorno=u[2]===v[2],inicio=v[0]===w[0],cruce=retorno&&inicio
  const n=distintas([u,v,w].flat()),principal=cruce&&n===7,alterno=cruce&&u[1]===v[1]&&n===6
  const sigue=t?t[0]===t[1]&&distintas(a.flat())===n+2:null
  return {orden,retorno,inicio,cruce,principal,alterno,sigue}
 })
 return queda
}
assert.deepEqual(evaluar(['ABC','DEC','DFG','HHI'].map(r=>[...r])).filter(q=>q.principal&&q.sigue).map(t=>t.orden),['XYZ'])
assert.equal(evaluar(['ABC','DBC','DFG'].map(r=>[...r])).filter(q=>q.alterno).length,2)
const porId=new Map(trios.map(t=>[clave(t),t]))
function medir(desplazar,numeros){
 const limpio=s=>numeros?num(s).join('.'):s
 const x=s=>limpio(s.split(/(?=[.:])/).slice(0,-1).join(''))
 const filas=[]
 for(const t of trios){
  let f=t
  const a=[],campos=[]
  while(f&&a.length<4){
   if(desplazar&&f.m)break
   const [g,y,z]=f.s
   a.push(desplazar?[limpio(y),limpio(z),x(f.x)]:[x(g),limpio(y),limpio(z)])
   campos.push(f.k)
   f=porId.get(f.id+'#'+f.d)
  }
  if(a.length<3)continue
  // En el corte desplazado las columnas de salida son Y, Z, X siguiente.
  const nombrar=o=>desplazar?[...o].map(h=>({X:'Y',Y:'Z',Z:'X+'})[h]).join(' '):o
  const e=evaluar(a)
  const ver=k=>e.filter(t=>t[k]).map(t=>nombrar(t.orden))
  filas.push({id:t.id,campos,a,retorno:ver('retorno'),inicio:ver('inicio'),cruce:ver('cruce'),principal:ver('principal'),alterno:ver('alterno'),cuarto:e.filter(t=>(t.principal||t.alterno)&&t.sigue).map(t=>nombrar(t.orden))})
 }
 const resumen=Object.fromEntries(['retorno','inicio','cruce','principal','alterno','cuarto'].map(k=>[k,filas.filter(t=>t[k].length).length]))
 return {n:filas.length,n4:filas.filter(t=>t.a.length===4).length,resumen,filas}
}
salida('versosSeguidos',{sha256:base.sha256,normal:medir(false,false),numeros:medir(false,true),corte:medir(true,false),corteNumeros:medir(true,true)})

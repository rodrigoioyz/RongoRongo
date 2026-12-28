// B128. node baston/sucesion.js I.csv [--verificar]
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


const ejes=[[0,1],[0,2],[1,2]]
const pareja=(a,b)=>a.map(x=>b.map(y=>+(x===y)))
function sumar(a){
 const m=Array.from({length:a[0]?.m.length??3},()=>Array(a[0]?.m.length??3).fill(0))
 for(const u of a)u.m.forEach((v,i)=>v.forEach((n,j)=>m[i][j]+=n))
 return m
}
function serie(datos){
 const mat=sumar(datos)
 const dif=m=>ejes.map(([i,j])=>m[i][j]-m[j][i])
 const delta=dif(mat),partes=[...new Set(datos.map(q=>q.id))].map(id=>{
  const pares=datos.filter(t=>t.id===id)
  const m=sumar(pares),d=dif(m)
  return {id,n:pares.length,m,d,sin:delta.map((x,i)=>x-d[i])}
 })
 const max=a=>Math.max(...a.map(Math.abs)),f={},conteos=[0,0,0]
 for(let k=0;k<2**partes.length;k++){
  const valor=partes.reduce((u,r,i)=>u.map((q,j)=>q+((k>>i)&1?1:-1)*r.d[j]),[0,0,0])
  const M=max(valor)
  f[M]=(f[M]||0)+1
  delta.forEach((x,i)=>{if(M>=Math.abs(x))conteos[i]++})
 }
 return {n:datos.length,mat,delta,partes,distribucionMax:f,pAjustada:conteos.map(x=>x/(2**partes.length))}
}
function medir(letras,terminal){
 const vista=t=>t.s.map((g,j)=>{
  let v=g.split(/[.:]/)
  if(!terminal&&!j)v.pop()
  return letras?(!terminal&&!j?g.split(/(?=[.:])/).slice(0,-1).join(''):g):v.flatMap(num).join('.')
 })
 const filas=[]
 const entradas=new Map(trios.map(t=>[clave(t),t]))
 for(const t of trios){
  const q=entradas.get(t.id+'#'+t.d)
  if(!q)continue
  assert.equal(t.x,q.s[0])
  const a=vista(t),b=vista(q)
  filas.push({id:t.id,prev:t.k,sig:q.k,frontera:t.impreso?'comun':t.m?'soloCSV':'sin',a,b,m:pareja(a,b)})
 }
 return {total:serie(filas),comun:serie(filas.filter(q=>q.frontera==='comun')),sin:serie(filas.filter(q=>q.frontera==='sin')),soloCSV:serie(filas.filter(q=>q.frontera==='soloCSV')),filas}
}
// Identificadores de personas según orden de aparición, independiente por testimonio.
// null cuando falta el padre de la primera persona. E, 1 a 10. H, 20 a 30.
const familias={E:[[1,null],[2,1],[3,2],[4,3],[5,3],[6,5],[7,6],[8,7],[9,8],[10,9]],
 H:[[1,0],[2,1],[3,1],[4,3],[5,4],[6,5],[7,6],[8,7],[9,8],[10,8],[11,9]]}
const textos=Object.fromEntries(Object.entries(familias).map(([id,datos])=>{
 const arcos=datos.slice(1).map(([x,p],i)=>({anterior:datos[i][0],actual:x,padre:p,
  directo:datos[i][0]===p,inverso:datos[i][1]===x,conPadreAnterior:datos[i][1]!==null}))
 return [id,{datos,arcos,directos:arcos.filter(q=>q.directo).length,inversos:arcos.filter(q=>q.inverso).length}]
}))
salida('sucesion',{sha256:base.sha256,textos,literal:medir(true,false),numerica:medir(false,false),entero:medir(true,true),enteroNumerico:medir(false,true)})

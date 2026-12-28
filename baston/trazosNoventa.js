// B170. node baston/trazosNoventa.js I.csv [--verificar]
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

const fs=require('node:fs')

const csv=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const todos=[]
for(const l of csv.trim().split('\n')){
 const [et,texto]=l.split(','),id='I'+Number(et.slice(2))
 const arr=texto.split('-').flatMap((s,i)=>{
  const v=s.match(/^(999[ht]?)\.(.+)$/)
  return (v?v.slice(1):[s]).map(t=>({s:t,k:i+1}))
 })
 for(let i=0;i<arr.length;i++){
  const {s,k}=arr[i],iz=arr[i-1]?.s??'',de=arr[i+1]?.s??''
  const simple=s.match(/^(\d{3})(f?)$/),base=simple?.[1]
  const izLeg=!!iz&&cierto(iz)&&!iz.includes('999')
  const compuesto=izLeg&&ini(iz),terminal=compuesto&&/[.:]076$/.test(iz)
  todos.push({id,k,s,iz,de,base,izLeg,compuesto,terminal,sola:iz==='076',f:s.includes('f'),izF:izLeg&&iz.includes('f')})
 }
}
function elegir(n,k){
 if(k<0||k>n)return 0
 let v=1
 for(let i=1;i<=Math.min(k,n-k);i++)v=v*(n-i+1)/i
 return Math.round(v)
}
function exacto(a){
 const lineas=[...new Set(a.map(t=>t.id))].map(id=>{
  const f=a.filter(q=>q.id===id)
  const n=f.length,k=f.filter(t=>t.f).length,m=f.filter(t=>t.terminal).length,o=f.filter(t=>t.terminal&&t.f).length
  const p=Array.from({length:k+1},(_,r)=>elegir(m,r)*elegir(n-m,k-r)/elegir(n,k))
  return {id,n,k,m,o,p}
 })
 let dist=[1],suma=0
 for(const {p,o} of lineas){
  const d=Array(dist.length+p.length-1).fill(0)
  dist.forEach((v,i)=>p.forEach((w,j)=>d[i+j]+=w*v))
  dist=d;suma+=o
 }
 const prob=dist[suma]
 assert(Math.abs(dist.reduce((x,y)=>x+y,0)-1)<1e-9)
 return {lineas,suma,dist,cola:dist.slice(suma).reduce((x,y)=>x+y,0),bilateral:dist.filter(p=>p<=prob+1e-12).reduce((x,y)=>x+y,0)}
}
function resumen(a){
 const f=t=>({n:t.length,tras076:t.filter(x=>x.terminal).length,despuesDeSuelto:t.filter(x=>x.sola).length,anteriorF:t.filter(x=>x.izF).length,ambas:t.filter(x=>x.izF&&x.terminal).length,
  dudosoIz:t.filter(x=>!x.izLeg).length})
 return {conF:f(a.filter(q=>q.f)),sinF:f(a.filter(q=>!q.f)),contraste:exacto(a.filter(q=>q.izLeg))}
}
const tipos=[...new Set(todos.map(t=>t.base).filter(n=>n&&!['999','076','000'].includes(n)))]
const tabla=tipos.map(s=>({s,...resumen(todos.filter(t=>t.base===s))})).filter(t=>t.conF.n&&t.sinF.n)
const con090=todos.filter(t=>num(t.s).includes('090'))
const simples=con090.filter(t=>t.base==='090'),resto=con090.filter(t=>t.base!=='090')
const verificar=t=>t.terminal&&t.base==='090'
salida('trazosNoventa',{sha256:base.sha256,n:todos.length,simples,resto,cuenta:resumen(simples),otrosF:resto.filter(t=>t.s.includes('090f')),tabla})
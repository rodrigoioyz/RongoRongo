// B100. node baston/longitudMarca.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const metodos={propia:t=>!!t.m&&!t.unida,todas:t=>!!t.m,comunes:t=>!!t.impreso}
const suma=a=>a.reduce((p,q)=>p+q,0)
const rango=n=>Array.from({length:n},(_,i)=>i)
const red=x=>Number(x.toPrecision(12))
function comb(n,k){
 if(k<0||k>n)return 0
 let r=1
 for(let i=1;i<=Math.min(k,n-k);i++)r*= (n-i+1)/i
 return r
}
function dist(N,K,M){
 return rango(Math.min(M,K)+1).map(j=>comb(K,j)*comb(N-K,M-j)/comb(N,M))
}
function juntar(a,b){
 const z=Array(a.length+b.length-1).fill(0)
 for(const [i,v]of a.entries())for(const [j,w]of b.entries())z[i+j]+=v*w
 return z
}
function calcular(casos,m,n,estrato=t=>t.id){
 const filas=casos.filter(t=>n===0||t.n===n||t.n>=3)
 const grupos=new Map()
 for(const t of filas){
  const k=estrato(t)
  if(!grupos.has(k))grupos.set(k,[])
  grupos.get(k).push(t)
 }
 let d=[1]
 const detalle=[]
 for(const [id,g]of grupos){
  const N=g.length,K=g.filter(t=>t.n<3).length,M=g.filter(m).length,A=g.filter(t=>t.n<3&&m(t)).length
  d=juntar(d,dist(N,K,M))
  detalle.push({id,N,K,M,A})
 }
 assert.ok(Math.abs(suma(d)-1)<1e-9)
 const s=k=>suma(detalle.map(t=>t[k]))
 const N=s('N'),K=s('K'),M=s('M'),A=s('A')
 const esperanza=suma(detalle.map(f=>f.M*f.K/f.N))
 assert.ok(Math.abs(esperanza-suma(d.map((x,i)=>x*i)))<1e-8)
 return {N,K,M,A,largas:N-K,marcadasLargas:M-A,esperanza:red(esperanza),
  pMenos:red(suma(d.slice(0,A+1))),informativos:detalle.filter(f=>f.M&&f.K&&f.M<f.N&&f.K<f.N).length,detalle}
}
assert.deepEqual(dist(4,2,2),[1/6,4/6,1/6])
assert.deepEqual(juntar([.5,.5],[.5,.5]),[.25,.5,.25])
const filas=base.limites,estrictas=filas.filter(estricta)
const metrica=(f,m,key)=>Object.fromEntries(['ambas','una','dos'].map((k,n)=>[k,calcular(f,m,n,key)]))
const series={}
for(const [a,f]of Object.entries({amplia:filas,estricta:estrictas})){
 series[a]={}
 for(const [b,m]of Object.entries(metodos))series[a][b]=metrica(f,m)
 // Sensibilidad. Una marca discutida pasa a ser dato ausente, sin recodificarla como cero.
 series[a].sinI10_114=metrica(f.filter(t=>!(t.id==='I10'&&t.m===114)),metodos.todas)
}
const admisibles=estrictas.filter(t=>t.n<=2).map(t=>[t.id,t.k,t.n,t.m])
const resultados={sha256:base.sha256,series,admisibles}
if(process.argv.includes('--verificar')){
 assert.deepEqual(resultados,require('./longitudMarca.json'))
 console.log('OK longitudMarca.json')
}else console.log(JSON.stringify(resultados))

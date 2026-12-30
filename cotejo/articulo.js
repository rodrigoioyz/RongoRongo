'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const red=x=>Number(x.toPrecision(10))
const periodo=id=>id==='Cb1'?'Cb1':'AB'.includes(id[0])?'BA':'CE'
const tiene=(v,x)=>v.includes(x)
const teH=v=>v.some((x,i)=>x===6&&v[i-1]===3)
const sola=v=>v.length===2&&v[0]===3
const categorias={
 articulo:[v=>tiene(v,6),teH],
 exacta:[v=>tiene(v,6),v=>sola(v)&&v[1]===6],
 corte:[teH,sola],
 sustantivo:[sola,v=>v[1]===6],
 sinTe:[v=>!teH(v),v=>tiene(v,6)],
 sinExacta:[v=>!(sola(v)&&v[1]===6),v=>tiene(v,6)],
}
function bin(n,k){
 if(k<0||k>n)return 0
 let x=1
 for(let i=1;i<=k;i++)x=x*(n+1-i)/i
 return x
}
function prueba(lineas){
 let mas=0,menos=0,a=0,b=0,c=0,d=0,e=0,utiles=0,masa=[1]
 for(const {tabla:[x,y,z,w]} of lineas){
  a+=x;b+=y;c+=z;d+=w
  const n=x+y+z+w,m=x+y,h=x+z
  if(!n)continue
  e+=m*h/n
  if(x*n>m*h)mas++
  if(x*n<m*h)menos++
  if(m>0&&m<n&&h>0&&h<n)utiles++
  const u=Array(masa.length+Math.min(h,m)).fill(0)
  for(let i=0;i<=Math.min(h,m);i++){
   const p=bin(h,i)*bin(n-h,m-i)/bin(n,m)
   for(const [j,q] of masa.entries())u[i+j]+=p*q
  }
  masa=u
 }
 assert.ok(Math.abs(masa.reduce((x,y)=>x+y,0)-1)<1e-7)
 return {mas,menos,cerca:[a,a+b],lejos:[c,c+d],media:red(e),utiles,
 doble:red(masa.reduce((p,q,i)=>p+(Math.abs(i-e)>=Math.abs(a-e)-1e-8?q:0),0))}
}
function calcular(m,radio,k){
 const [admite,caso]=categorias[k]
 const lineas=m.map(({id,g,filas:f})=>{
  const p=g.flatMap((a,i)=>a[0]===1?[1+Math.floor((i+.5)*f.length/g.length)]:[])
  const tabla=[0,0,0,0]
  for(const {voz,lectura} of f)if(admite(voz)){
   const cerca=p.some(t=>Math.abs(t-lectura)<=radio)
   tabla[(cerca?0:2)+(caso(voz)?0:1)]++
  }
  return {id,tabla}
 })
 const por=Object.fromEntries(['BA','Cb1','CE','B','A','C','E'].map(k=>[k,
  prueba(lineas.filter(r=>k.length===1?r.id[0]===k:periodo(r.id)===k))]))
 return {k,radio,todo:prueba(lineas),por:radio===1?por:undefined,
  lineas:radio===1?lineas.filter(t=>t.tabla.some(Boolean)):undefined}
}
const datos=O.map(o=>Object.keys(categorias).map(k=>[0,1,2].map(r=>calcular(capa(o),r,k))))
salida('articulo',{hash,datos})

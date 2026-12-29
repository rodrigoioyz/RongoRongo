'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const red=x=>Math.round(x*1e8)/1e8
function comb(n,k){
 if(k<0||k>n)return 0
 let y=1
 for(let j=0;j<k;j++)y=y*(n-j)/(j+1)
 return y
}
function medir(m,radio){
 const casos=[],cuentas={solo:[0,0],compuesto:[0,0]}
 for(const {id,g,filas} of m){
  const voz=filas.filter(t=>t.voz.join('.')==='3.6').map(t=>t.lectura)
  const lista=g.flatMap((a,i)=>{
   if(a[0]!==1||a.includes(0)||a.includes(999))return []
   const p=1+Math.floor((i+.5)*filas.length/g.length)
   const acierto=voz.some(t=>Math.abs(t-p)<=radio)
   const solo=a.length===1
   const c=solo?cuentas.solo:cuentas.compuesto
   c[0]+=+acierto;c[1]++
   return [{G:i+1,a:a.join('.'),p,acierto,solo}]
  })
  const n=lista.length,s=lista.filter(t=>t.solo).length
  if(!s||s===n)continue
  const h=lista.filter(t=>t.acierto).length,b=lista.filter(t=>t.solo&&t.acierto).length
  casos.push({id,n,s,h,b,lista,voz})
 }
 function combinar(c){
  let masa=[1],real=0,media=0,informativas=0,simples=0,unidos=0,aciertos=0
  for(const {s,n,h,b} of c){
   const aux=Array(masa.length+s).fill(0)
   for(let i=0;i<=s;i++){
    const p=comb(h,i)*comb(n-h,s-i)/comb(n,s)
    for(const [k,w] of masa.entries())aux[k+i]+=w*p
   }
   masa=aux
   real+=b;media+=h*s/n;informativas+=+(h>0&&h<n)
   simples+=s;unidos+=n-s;aciertos+=h
  }
  assert.ok(Math.abs(masa.reduce((a,b)=>a+b,0)-1)<1e-8)
  return {lineas:c.length,informativas,solo:[real,simples],compuesto:[aciertos-real,unidos],media:red(media),
   colaDoble:red(masa.reduce((v,p,i)=>v+(Math.abs(i-media)>=Math.abs(real-media)-1e-9?p:0),0))}
 }
 return {radio,cuentas,todas:combinar(casos),sinC:combinar(casos.filter(t=>t.id[0]!=='C')),
 sinE:combinar(casos.filter(t=>t.id[0]!=='E')),casos:radio===1?casos:undefined}
}
salida('mixtas',{hash,datos:O.map(o=>[0,1,2].map(r=>medir(capa(o),r)))})

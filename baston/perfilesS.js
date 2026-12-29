// B343. Límites de la tinta en las cuatro zonas del calco de Sb7.
'use strict'
const assert=require('node:assert/strict')
const {ventanas}=require('./perfilesS.json')
function medir(t){
 return ventanas.flatMap(({id,x,y,w,h,r})=>{
  const a=Buffer.from(r,'base64')
  assert.equal(a.length,w*h)
  return ['alto','bajo'].map(parte=>{
   const X=[],Y=[]
   for(let i=0;i<a.length;i++){
    const v=y+Math.floor(i/w)
    if((v<=222)===(parte==='alto')&&a[i]<t){X.push(x+i%w);Y.push(v)}
   }
   const rango=z=>[Math.min(...z),Math.max(...z)]
   const ancho=Math.max(...X)-Math.min(...X)+1,alto=Math.max(...Y)-Math.min(...Y)+1
   return {id,parte,t,x:rango(X),y:rango(Y),ancho,alto,tinta:Y.length}
  })
 })
}
const datos=[96,112,128,144,160,176,192].map(medir)
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos[2].map(t=>[t.ancho,t.alto]),[[9,13],[7,9],[7,10],[6,9]])
 assert.ok(datos.every(([,a,,b])=>a.alto*b.ancho<b.alto*a.ancho))
 console.log('OK perfilesS')
}else console.table(datos.flat())

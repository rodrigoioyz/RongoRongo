// B326 · node baston/puntosI6.js
'use strict'
const assert=require('node:assert/strict')
const {ventanas}=require('./puntosI6.json')
for(const t of [96,128,160]){
 const datos=ventanas.map(({id,y,r})=>{
  const a=Buffer.from(r,'base64')
  assert.equal(a.length,9*17)
  const filas=[]
  for(let j=0;j<17;j++)if(a.subarray(9*j,9*j+9).some(x=>x<t))filas.push(y+j)
  const hueco=Math.max(...filas.slice(1).map((x,i)=>x-filas[i]-1))
  return {id,filas,alto:filas.at(-1)-filas[0]+1,hueco}
 })
 console.log(t,JSON.stringify(datos))
}

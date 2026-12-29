// B357. Usa el CSV privado de R198. Se publican coordenadas y recuentos.
'use strict'
const assert=require('node:assert/strict')
const {cargar,palabras,huella}=require('../serie022/listas.js')
const r=cargar(process.argv[2]),map=new Map(),repetidos=[]
for(const id of new Set(r.map(x=>x[0]))){
 const firma=JSON.stringify(r.filter(y=>y[0]===id).map(y=>y.slice(3,7)))
 if(map.has(firma))repetidos.push(id)
 else map.set(firma,id)
}
assert.equal(map.size,94)
const filas=r.filter(t=>!repetidos.includes(t[0])&&t[3]&&t[4])
const patrones=['te manu kua huki','kua huki','te mea ke no te henua','te mea ke','mea ke','no te henua','te henua','toki te henua','henua huri hia','ariki','honui','huki','ku huki','he huki','kua','ku','meake','toki','henua','o te henua']
const lugares=Object.fromEntries(patrones.map(s=>[s,[]]))
const cortes=[]
function iguales(a,b){return a.length===b.length&&a.every((u,i)=>u===b[i])}
for(const [id,,,linea,rap,,,fila] of filas){
 const t=palabras(rap)
 for(const i of t.keys()){
  const sitio=[id,linea,+fila,i+1]
  for(const s of patrones){
   const p=s.split(' ')
   if(iguales(t.slice(i,i+p.length),p))lugares[s].push(sitio)
  }
  for(const k of [2,3,4]){
   const a=t.slice(i,i+k)
   if(a.length!==k)continue
   for(let j=i+1;j+k<=t.length&&j<=i+k+8;j++){
    if(!iguales(a,t.slice(j,j+k)))continue
    const d=j-i-k
    if(d>0){
     const b=t.slice(i+k,j)
     cortes.push({sitio,k,d,indicador:['te','ko','i','e','ka','he','ki','o','a','kua'].includes(b[0])?b[0]:'otros',contiene:patrones.filter(s=>(' '+b.join(' ')+' ').includes(' '+s+' '))})
    }
    break
   }
  }
 }
}
function resumen(z){
 const unicos=new Set(z.map(t=>t.sitio[0]+'#'+t.sitio[2]))
 return [z.length,unicos.size,new Set(z.map(t=>t.sitio[0])).size]
}
const grupos=[false,true].map(escolar=>{
 const f=t=>t[0].startsWith('solar')===escolar
 const z=cortes.filter(t=>f(t.sitio)),seis=z.filter(t=>t.d===6)
 const porK=[2,3,4].map(k=>({k,todo:resumen(z.filter(t=>t.k===k)),seis:resumen(seis.filter(t=>t.k===k))}))
 const inicio=Object.fromEntries([...new Set(seis.map(t=>t.indicador))].sort().map(s=>[s,seis.filter(t=>t.indicador===s).length]))
 return {escolar,n:resumen(z),seis:resumen(seis),porK,inicio,formas:Object.fromEntries(patrones.map(s=>[s,lugares[s].filter(f).length]))}
})
const ejemplos=cortes.filter(t=>t.d===6||t.contiene.length||['costumbres01#8','ariki02#16'].includes(t.sitio[0]+'#'+t.sitio[1]))
const juntos=filas.filter(t=>{const u=palabras(t[4]);return u.includes('ariki')&&u.includes('honui')}).map(t=>[t[0],t[3]])
const datos={juntos,huella,repetidos,tablas:map.size,filas:filas.length,grupos,ejemplos,lugares}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./marcosHistoricos.json'));console.log('OK marcosHistoricos')
}else console.log(JSON.stringify(datos))

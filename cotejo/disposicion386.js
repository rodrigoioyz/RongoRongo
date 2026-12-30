'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B504. Series maximas de componentes de pez dentro de la linea. Un componente
// distinto, un grupo vacio o una incognita interrumpe la serie. No se rellena Bv9.
const K=[700,710,711],omitir=['Aa7','Er9','Er5','Er6','Cb14','Ca5']
function extraer({id,g,filas:f}){
 const a=g.flatMap((b,i)=>(b.length?b:[0]).map(x=>({x,G:i+1}))),r=[]
 for(let i=0;i<a.length;i++){
  if(!K.includes(a[i].x))continue
  let j=i+1
  while(j<a.length&&K.includes(a[j].x))j++
  const ini=a[i].G,fin=a[j-1].G,n=j-i,v=g.slice(ini-1,fin)
  const otro=v.flat().some(x=>!K.includes(x))
  const clase=n===1?(otro?'unido':'solo'):ini===fin?'juntos':otro?'mixtos':'separados'
  const c=Math.floor(((ini+fin-1)/2)*f.length/g.length)
  r.push({id,ini,fin,v,n,clase,c,centro:f[c].W})
  i=j-1
 }
 return r
}
function medir(o){
 const todos=capa(o).map(t=>({...t,r:extraer(t)}))
 const expresiones=t=>{
  const v=t.voz
  return {ika:v.includes(169),tui:v.includes(169)&&v.includes(434),
   dos:v.includes(169)&&(v.includes(345)||v.some((x,i)=>x===8&&v[i-1]===7)),
   tres:v.includes(169)&&(v.includes(348)||v.some((x,i)=>x===336&&v[i-1]===7))}
 }
 const casos=t=>t.filas.flatMap((a,i)=>{
  const m=expresiones(a)
  return m.tui||m.dos||m.tres?[{id:t.id,W:a.W,v:a.voz,m,candidatos:t.r.map(x=>
   ({ini:x.ini,fin:x.fin,n:x.n,clase:x.clase,d:Math.abs(i-x.c)})).filter(x=>x.d<=4)}]:[]
 })
 const recuento=[]
 for(const retirar of [true,false])for(const margen of [0,1,2,3,4]){
  const grupos={}
  for(const {id,r,filas:f} of todos){
   if(retirar&&omitir.includes(id))continue
   for(const t of r){
    const k=t.clase+t.n
    const d=grupos[k]??={n:0,ika:0,tui:0,dos:0,tres:0}
    d.n++
    const cerca=f.slice(Math.max(0,t.c-margen),t.c+margen+1).map(expresiones)
    for(const p of ['ika','tui','dos','tres'])if(cerca.some(x=>x[p]))d[p]++
   }
  }
  recuento.push({retirar,margen,grupos})
 }
 return {multiples:todos.flatMap(x=>x.r.filter(a=>a.n>1)),expresiones:todos.flatMap(casos),recuento}
}
salida('disposicion386',{hash,K,omitir,datos:O.map(medir)})

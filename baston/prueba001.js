// B59. node baston/prueba001.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}


const base=JSON.parse(fs.readFileSync(path.join(__dirname,'familiasExternas.json'),'utf8'))
assert.equal(sha256,base.sha256)
const media=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null
const aves=[400,430,600,630]
function diagnostico(train,test,sin001,sinR){
 const usar=d=>!sinR||d[1]!=='R'
 const datos=test.detalle.filter(usar)
 const resultados=[]
 for(const [id,f,x,iz,de] of datos){
  const puntos=test.aprende.map(y=>{
   const familias={}
   for(const d of train.detalle.filter(usar)){
    if(d[1]===f||d[2]!==y)continue
    const valor=Number((!sin001||iz!=='001')&&d[3]===iz)+Number(d[4]===de)
    ;(familias[d[1]]??=[]).push(valor)
   }
   return media(Object.values(familias).map(media))
  })
  const c=test.prueba.indexOf(x)
  assert(c>=0)
  const dif=puntos[c]-puntos[1-c]
  resultados.push({id,f,c,v:puntos.includes(null)?null:Math.abs(dif)<1e-12?.5:Number(dif>0)})
 }
 const r=resultados.filter(d=>d.v!=null)
 const clases=[0,1].map(c=>{
  const familias={}
  for(const d of r.filter(d=>d.c===c))(familias[d.f]??=[]).push(d.v)
  return media(Object.values(familias).map(media))
 })
 const equilibrio=clases.includes(null)?null:media(clases)
 return {destino:test.prueba,sin001,sinR,clases,equilibrio,aciertos:r.filter(d=>d.v===1).length,errores:r.filter(d=>d.v===0).length,empates:r.filter(d=>d.v===.5).length,sinPrueba:datos.length-r.length,aciertosMinoritarios:r.filter(d=>d.c===1&&d.v===1).map(d=>d.id)}
}
function medir(ed,baseEd){
 const sensibilidad=[[true,false],[false,true],[true,true]].flatMap(([a,b])=>[0,1].map(i=>diagnostico(baseEd[1-i],baseEd[i],a,b)))
 const entre=[],dentro=[],sinAnterior=[]
 for(const [l,G] of ed){
  if('ABCE'.includes(l[0]))continue
  G.forEach((g,i)=>{
   if(g.length<2||!leg(g))return
   const id=l+'g'+(i+1)
   if(aves.includes(g[0])){
    const entrada=[id,txt(G[i-1]),txt(g),g[0]]
    ;(leg(G[i-1])?entre:sinAnterior).push(entrada)
   }
   g.forEach((x,j)=>{
    if(aves.includes(x)&&g[j-1]===1)dentro.push([id,txt(g),j+1,x])
   })
  })
 }
 const tabla=aves.map(x=>({x,previo001:entre.filter(d=>d[3]===x&&d[1]==='001').length,otro:entre.filter(d=>d[3]===x&&d[1]!=='001').length,interno:dentro.filter(d=>d[3]===x).length}))
 assert.equal(tabla.reduce((s,v)=>s+v.previo001+v.otro,0),entre.length)
 return {sensibilidad,tabla,entre,dentro,sinAnterior}
}
const D1=medir(M[0],base.D1), D2=medir(M[1],base.D2)
emitir('prueba001.json',{sha256,D1,D2})

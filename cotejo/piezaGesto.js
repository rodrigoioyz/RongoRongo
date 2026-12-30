'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B526. Prediccion sin ajustar por 384 o 386. Cada componente cuenta una vez.
const bases=[200,300,320,340,370,400,520,730]
const quitar=new Set('Hv5 Pv6 Hr4 Qr4 Hr6 Pr6 Qr6 Hv6 Pv7'.split(' '))
function medir(m){
 const pos=[]
 for(const [nombre,g] of m){
  const id=nombre.replace(/^([HPQ])a/,'$1r').replace(/^([HPQ])b/,'$1v')
  g.forEach((s,i)=>s.forEach((x,j)=>{
   if([4,6].includes(x%10)&&[...bases,380].includes(x-x%10))
    pos.push({id,G:i+1,K:j+1,b:x-x%10,h:x%10})
  }))
 }
 function suma(a){return [4,6].map(k=>a.filter(t=>t.h===k).length)}
 const piezas=[...new Set(pos.map(t=>t.id[0]))].sort().map(obj=>{
  const filas=pos.filter(t=>t.id[0]===obj),otros=filas.filter(t=>t.b!==380),meta=filas.filter(t=>t.b===380)
  const porBase=bases.map(b=>({b,n:suma(otros.filter(t=>t.b===b)),sin:suma(otros.filter(t=>t.b!==b)),
   sinNiLineas:suma(otros.filter(t=>t.b!==b&&!quitar.has(t.id)))}))
  const entrenamiento=suma(otros),control=suma(otros.filter(t=>!quitar.has(t.id)))
  const porLinea=[...new Set(meta.map(t=>t.id))].map(id=>({id,n:suma(meta.filter(t=>t.id===id))}))
  return {obj,entrenamiento,control,porBase,objetivo:suma(meta),porLinea,meta}
 })
 const comparar=(a,b)=>a[0]*(b[0]+b[1])-b[0]*(a[0]+a[1])
 const contrastes=[]
 for(const v of ['P','Q']){
  const [x,y]=['H',v].map(k=>piezas.find(t=>t.obj===k))
  for(const campo of ['sin','sinNiLineas'])contrastes.push({v,campo,
    mayorEnH:bases.filter((b,i)=>comparar(x.porBase[i][campo],y.porBase[i][campo])>0)})
 }
 const pruebas=piezas.filter(t=>t.meta.length&&t.entrenamiento[0]!==t.entrenamiento[1])
 const pred=pruebas.map(t=>({obj:t.obj,aciertos:t.objetivo[+(t.entrenamiento[1]>t.entrenamiento[0])],n:t.meta.length}))
 return {piezas,contrastes,pred}
}
salida('piezaGesto',{hash,bases,quitar:[...quitar],datos:M.map(medir)})

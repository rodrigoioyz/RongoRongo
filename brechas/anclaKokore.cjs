'use strict'
// Lectura de las matrices y del recitado cotejado de M22.
const {tabla,assert}=require('./base.cjs')
const src=require('fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8')
const [M,O]=JSON.parse(require('zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {correcciones}=require('../articulos/metoro/replica/definitivo.json')
const parches=new Map(correcciones.map(r=>[r.linea+'#'+r.segmento,r]))
function* corpus(){
for(const [k,matriz] of M.entries()){
 const c='D'+(k+1),voz=Object.fromEntries(O[k])
 for(const [nombre,x] of matriz){
  if(!/^[ABCE]/.test(nombre))continue
  const id=k?nombre.replace(/^([BE])a/,'$1r').replace(/^([BE])b/,'$1v'):nombre
  const y=voz[id].flatMap((s,n)=>{
   const r=parches.get(id+'#'+(n+1))
   if(!r)return [s]
   assert(JSON.stringify(s)===JSON.stringify(r.antes))
   return r.despues
  })
  yield {nombre,id,x,y,c}
 }
}
}
module.exports={corpus}
if(require.main===module){
 const pares=[],tramo=[],lista=[]
 for(const {nombre,id,x,y,c} of corpus()){
  const i40=x.flatMap((t,i)=>t.join('.')==='40'&&x[i+2]?.join('.')==='40'?[i]:[])
  const kok=y.flatMap((t,i)=>t.includes(260)?[i]:[])
  const doble=kok.filter(j=>y[j+2]?.includes(260))
  if(i40.length||kok.length)lista.push({c,id,grupos40:i40.map(i=>i+1).join(',')||'-',
   vozKokore:kok.map(j=>j+1).join(',')||'-',paso2:doble.map(j=>j+1).join(',')||'-'})
  for(const i of i40)for(const j of doble){
   pares.push({c,id,g:i+1,w:j+1,d:j-i,primera:y[j].join('.'),segunda:y[j+2].join('.')})
   for(let d=-5;d<=3;d++){
    const a=x[i+d],b=y[j+d]
    if(!a||!b)continue
    const palabras=[[260,'kokore'],[176,'hokohuki'],[50,'hua'],[6,'henua'],[463,'henua'],[40,'manu']]
    tramo.push({c,id,d,ref:nombre+'#'+(i+d+1),grupo:a.join('.'),w:j+d+1,
     palabras:palabras.filter(([u])=>b.includes(u)).map(([,s])=>s).join(',')||'-',
     codigos:b.join('.'),proporcional:1+Math.floor((i+d+.5)*y.length/x.length)})
   }
  }
 }
 assert(pares.length===2)
 tabla('anclaKokore',pares)
 tabla('tramoKokore',tramo)
 tabla('buscarKokore',lista)
}

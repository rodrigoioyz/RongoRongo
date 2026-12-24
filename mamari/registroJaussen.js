'use strict'
// R217. Longitud del registro de Metoro. Sin alineación aprendida.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const fuente=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[\w+/=]{500,}/)[0],'base64')))
const suma=a=>a.reduce((s,x)=>s+x,0),media=a=>suma(a)/a.length,red=x=>Number(x.toFixed(6))
const antes=l=>'BA'.includes(l[0]),despues=l=>!antes(l)&&l!=='Cb1'
function recuento(lineas){
 const ids=suma(lineas.map(([,w])=>w.flat().length)),segmentos=suma(lineas.map(([,w])=>w.length))
 const grupos=suma(lineas.map(([,,g])=>g.length))
 return {lineas:lineas.length,ids,segmentos,grupos,porSegmento:red(ids/segmentos),porGrupo:red(ids/grupos)}
}
function comunes(L,minimo,desplazar=false){
 // Comparar la longitud del segmento más próximo al centro de cada grupo completo.
 // En un empate exacto se usa el segmento posterior. Pueden reutilizarse segmentos.
 const tipos=new Map()
 for(const [l,W,G] of L)if(l!=='Cb1')G.forEach((g,k)=>{
  if(!g.length||g.some(x=>!x||Math.abs(x)===999))return
  const clave=g.map(Math.abs).join('.'),j=Math.floor((2*k+1)*W.length/(2*G.length))
  if(!tipos.has(clave))tipos.set(clave,[[],[]])
  const destino=desplazar?(j+Math.floor(W.length/2))%W.length:j
  tipos.get(clave)[antes(l)?0:1].push(W[destino].length)
 })
 const filas=[]
 for(const [tipo,[a,b]] of tipos)if(Math.min(a.length,b.length)>=minimo)
  filas.push({tipo,n:[a.length,b.length],antes:red(media(a)),despues:red(media(b)),cambio:red(media(b)-media(a))})
 return {minimo,tipos:filas.length,menor:filas.filter(x=>x.cambio<0).length,igual:filas.filter(x=>x.cambio===0).length,
  mediaAntes:red(media(filas.map(x=>x.antes))),mediaDespues:red(media(filas.map(x=>x.despues))),
  ...(minimo===5&&!desplazar?{filas}:{})}
}
function calcular(){
 assert.deepEqual(...O.map(L=>L.map(([l,w])=>[l,w])))
 return O.map((L,d)=>{
  const resumen=f=>recuento(L.filter(([l])=>f(l)))
  const piezas=Object.fromEntries([...'BACE'].map(c=>[c,resumen(l=>l[0]===c)]))
  const pre=resumen(antes),post=resumen(despues)
  const completos=f=>recuento(L.filter(([l])=>f(l)).map(([l,w,g])=>
   [l,w,g.filter(x=>x.length&&x.every(c=>c!==0&&Math.abs(c)!==999))]))
  const a=completos(antes),b=completos(despues)
  const sinNota=L.filter(([l])=>despues(l)).map(([l,W,G])=>{
   if(l!=='Cb4')return [l,W,G]
   assert.equal(W[13][0],640)
   return [l,W.map((w,j)=>j===13?w.slice(1):w),G]
  })
  return {edicion:'D'+(d+1),piezas,pre,frontera:resumen(l=>l==='Cb1'),post,postSinNota:recuento(sinNota),
   desdeC:resumen(l=>!antes(l)),desdeCb2SoloC:resumen(l=>l[0]==='C'&&l!=='Cb1'),
   cambioPorGrupoPct:red(100*((post.ids*pre.grupos)/(pre.ids*post.grupos)-1)),
   sinGruposInciertos:{pre:a,post:b,cambioPorGrupoPct:red(100*((b.ids*a.grupos)/(a.ids*b.grupos)-1))},
   comunes:[3,5,10].map(m=>comunes(L,m)),mediaVuelta:comunes(L,5,true)}
 })
}
function comprobar(x=calcular()){
 assert.equal(x.length,2)
 for(const [i,d] of x.entries()){
  assert.equal(d.pre.lineas+d.post.lineas+d.frontera.lineas,83)
  assert.deepEqual([d.pre.ids,d.frontera.ids,d.post.ids],[10347,101,4334])
  assert.equal(d.postSinNota.ids,d.post.ids-1)
  assert.equal(d.piezas.C.grupos,[770,780][i])
 }
 return x
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={calcular,comprobar}

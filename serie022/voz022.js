'use strict'
// R203. Recuento de renglón completo, sin alinear W con G por proximidad.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const fuente=p=>fs.readFileSync(path.join(__dirname,'../experimentos',p),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(
 fuente('Viento_lluvia.js').match(/[\w+/=]{500,}/)[0],'base64')))
const [impreso,alineado]=fuente('Prueba_022.js')
 .match(/const tags=(\{[^\n]+?\}), aligned=(\[\{[^\n]+\])$/m).slice(1).map(x=>JSON.parse(x))
const tapa=v=>v.includes(400)||v.some((x,i)=>x===65&&v[i+1]===41)
const huki=v=>v.includes(176)
const indices=(w,f)=>w.flatMap((v,i)=>f(v)?[i+1]:[])
function recuentos(d){
 return O[d].flatMap(([l,w,g])=>{
  const marca=alineado[d][l]
  if(l!=='Aa1'&&!/^ff+$/.test(marca))return []
  assert.equal(marca.length,g.flat().filter(x=>x===22).length)
  const T=indices(w,tapa),H=indices(w,huki),TH=indices(w,v=>tapa(v)||huki(v))
  return [{l,f:[...marca].filter(x=>x==='f').length,marca,impreso:impreso[l],T,H,TH}]
 })
}
function calcular(){
 const filas=recuentos(0)
 assert.deepEqual(filas,recuentos(1))
 const a=filas.find(x=>x.l==='Aa1'),otros=filas.filter(x=>x!==a)
 const contraste=['T','TH'].map(c=>({modelo:c,n:otros.length,
  exactas:otros.filter(x=>x.f===x[c].length).map(x=>x.l),
  errorAbsoluto:otros.reduce((s,x)=>s+Math.abs(x[c].length-x.f),0)}))
 const w=O[0].find(x=>x[0]==='Aa1')[1]
 const n=9,ini=a.T[0],fin=a.T.at(-1)
 const ventana=w.slice(ini-1,fin)
 const alternativas=[...new Set(ventana.flat())].flatMap(id=>{
  const agrega=indices(ventana,v=>!tapa(v)&&v.includes(id)).map(x=>x+ini-1)
  return agrega.length+a.T.length===n?[{id,agrega}]:[]
 })
 const paresDistintos=new Set(alternativas.map(x=>x.agrega.join(','))).size
 return {filas,contraste,ini,fin,alternativas,paresDistintos}
}
function comprobar(){
 const r=calcular(),a=r.filas.find(x=>x.l==='Aa1')
 assert.deepEqual(a.T,[20,22,24,29,36,39,41])
 assert.deepEqual(a.H,[26,34,54])
 assert.deepEqual(r.contraste.map(x=>[x.n,x.exactas.length,x.errorAbsoluto]),[[9,3,9],[9,2,11]])
 assert.equal(r.alternativas.length,8)
 assert.equal(r.paresDistintos,6)
 return r
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={calcular,comprobar}

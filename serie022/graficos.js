'use strict'
// R199–R200. Cada posición conserva su línea, su grupo y su índice en el grupo.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const matriz=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(matriz.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function linea([l,g]){
 return g.flatMap((grupo,i)=>grupo.map((n,k)=>({n,ref:l+' G'+(i+1)+'.'+(k+1),k})))
}
const rotulo=a=>a.map(n=>String(n).padStart(3,'0')).join(' ')
const posiciones=(s,pat)=>s.flatMap((_,i)=>pat.every((v,j)=>s[i+j]?.n===v)?[i]:[])
function serie(fuente,nombres,marca){
 const s=nombres.flatMap(l=>linea(fuente.find(v=>v[0]===l)))
 const a=posiciones(s,[554])
 assert.equal(a.length,1)
 const laguna=s.findIndex((x,i)=>i>a[0]&&x.n===0)
 const top=laguna===-1?s.length:laguna
 const m=posiciones(s,marca).filter(i=>i>a[0]&&i<top)
 assert.equal(m[0],a[0]+1)
 const entre=m.slice(1,10).map((i,j)=>{
  const t=s.slice(m[j]+marca.length,i)
  assert(t.length&&t.every(x=>x.n!==0))
  return {desde:t[0].ref,hasta:t.at(-1).ref,componentes:t.map(x=>x.n)}
 })
 return {lineas:nombres,delimitadores:m.slice(0,10).map(i=>s[i].ref),
  cortes:m.slice(0,10).filter(i=>s[i].k>0).map(i=>s[i].ref),
  entre,otrosDelimitadores:m.slice(10).map(i=>s[i].ref),
  extremo:m.length<10?{resto:rotulo(s.slice(m.at(-1)+marca.length,top).map(x=>x.n)),
   motivo:laguna===-1?'fin de la línea examinada':'componente desconocido'}:null}
}
function perfil(t){
 return [[8],[8,81],[8,81,82],[8,81,82,551],[8,81,82,551,552]].map(f=>{
  const donde=primero=>t.slice(0,8).flatMap(({componentes:a},i)=>
   (primero?f.includes(a[0]):a.some(x=>f.includes(x)))?[i+1]:[])
  return {familia:rotulo(f),presente:donde(false),inicial:donde(true)}
 })
}
function calcular(d){
 const fuente=M[d],cara=d?'a':'r'
 const A=serie(fuente,['Aa1'],[22])
 const [P,H,Q]=['P','H','Q'].map(l=>serie(fuente,(l==='H'?[5,6]:[5]).map(n=>l+cara+n),[15,22]))
 const lineas=fuente.map(linea)
 function buscar(pat){
  return lineas.flatMap(s=>posiciones(s,pat).map(i=>s[i].ref))
 }
 const casos=Object.fromEntries([[15,22],[554],[553],[551],[551,3],[551,61],[8,61],[81,61],
  [61,8],[61,81],[200,81,200],[200,8,200]].map(p=>[rotulo(p),buscar(p)]))
 const coincidencias=P.entre.flatMap(({componentes:p},i)=>rotulo(p)===rotulo(A.entre[i].componentes)?[i+1]:[])
 return {edicion:'D'+(d+1),lineas:lineas.length,total022:buscar([22]).length,A,P,H,Q,
  perfiles:{A:perfil(A.entre),P:perfil(P.entre)},coincidencias,casos}
}
const datos=[0,1].map(calcular)
function comprobar(){
 for(const [d,r] of datos.entries()){
  assert.deepEqual([r.A,r.P,r.H,r.Q].map(s=>s.entre.length),[9,9,d?7:5,3])
  assert.deepEqual(r.coincidencias,[5,6,7,8,9])
  assert.deepEqual(r.perfiles.P[0].presente,[1,4,5,6,7,8])
  assert.deepEqual(r.perfiles.P[0].inicial,d?[1,4,5,6,7,8]:[4,5,7,8])
  assert.equal(r.perfiles.P[1].presente.length,8)
  assert.deepEqual(r.perfiles.A.map(p=>p.presente.length),[4,4,5,7,8])
  assert.deepEqual(r.casos['015 022'].sort(),[r.P,r.Q,r.H].flatMap(s=>s.delimitadores).sort())
  assert.equal(r.casos['551'].length,14)
  assert.equal(r.casos['551 003'].length,6)
  assert(r.casos['551 003'].every(s=>/^[PHQ][ar]3 /.test(s)))
  assert.equal(r.casos['008 061'].length,1)
  assert.equal(r.casos['081 061'].length,2)
  assert.equal(r.casos['061 008'].length+r.casos['061 081'].length,0)
  assert.equal(r.casos['200 008 200'].length,d)
 }
}
if(require.main===module){
 comprobar()
 console.log(JSON.stringify(datos,null,2))
}
module.exports={datos,comprobar}

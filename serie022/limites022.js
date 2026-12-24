'use strict'
// R208. La detección solo usa 022, 015 y la distinción entre daños y otros componentes.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const s=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(s.match(/[\w+/=]{500,}/)[0],'base64')))
function cadenas(v,maximo){
 const resultado=[]
 let a=[]
 function cerrar(){
  if(a.length>=2)resultado.push(a)
  a=[]
 }
 for(const [i,c] of v.entries()){
  if(c!==22)continue
  const desde=i-Number(v[i-1]===15)
  const clase=desde===i?'022':'015 022'
  const anterior=a.at(-1)
  if(anterior){
   const intervalo=v.slice(anterior.i+1,desde)
   if(anterior.clase!==clase||!intervalo.length||intervalo.length>maximo||intervalo.includes(0))cerrar()
  }
  a.push({clase,desde,i})
 }
 cerrar()
 return resultado
}
function buscar(d,maximo,union){
 const a=M[d],h=d?'Ha':'Hr'
 const filas=a.filter(([l])=>!union||l!==h+'6').map(([l,g])=>{
  if(union&&l===h+'5')return [l+'–6',g.concat(a.find(([x])=>x===h+'6')[1])]
  return [l,g]
 })
 const series=[]
 for(const [l,g] of filas){
  const z=g.flat()
  const sinNombres=z.map(x=>[0,15,22].includes(x)?x:-1)
  for(const c of cadenas(sinNombres,maximo)){
   const ini=c[0].desde,fin=c.at(-1).i
   const intervalos=c.slice(1).map((x,j)=>z.slice(c[j].i+1,x.desde))
   series.push({l,marca:c[0].clase,marcas:c.length,desde:ini+1,hasta:fin+1,
    antes:z[ini-1]??null,intervalos,despues:z[fin+1]??null})
  }
 }
 return series.sort((a,b)=>b.marcas-a.marcas||a.l.localeCompare(b.l,'en')||a.desde-b.desde)
}
function resumen(d,maximo,union){
 const a=buscar(d,maximo,union)
 const frecuencias={}
 for(const v of a)frecuencias[v.marcas]=(frecuencias[v.marcas]||0)+1
 return {maximo,union,frecuencias,series:a.filter(x=>x.marcas>=4)}
}
// Control de todas las etiquetas. Cada componente es un posible separador simple.
// No se reconoce 015 022 como pareja y no se unen líneas.
function otras(d,tope){
 const largas=[]
 for(const [l,g] of M[d]){
  const z=g.flat()
  for(const marca of new Set(z)){
   if(marca===0)continue
   const t=z.map(x=>x===marca?22:x===0?0:-1)
   for(const c of cadenas(t,tope)){
    if(c.length>=8)largas.push({l,marca,marcas:c.length,inicio:c[0].i+1})
   }
  }
 }
 return largas.sort((a,b)=>b.marcas-a.marcas)
}
function calcular(){
 return [0,1].map(d=>({edicion:'D'+(d+1),soloLineas:resumen(d,3,false),
  conPuenteH:[2,3,4,6].map(m=>resumen(d,m,true)),todasConCuatro:otras(d,4)}))
}
function comprobar(){
 assert.equal(cadenas([22,-1,22,0,22,-1,22],3).length,2)
 assert.equal(cadenas([22,-1,15,22],3).length,0)
 assert.equal(cadenas([22,22],3).length,0)
 assert.equal(cadenas([15,22,-1,-1,-1,15,22],3)[0].length,2)
 const datos=calcular()
 for(const a of datos){
  const b=a.conPuenteH[1].series
  const dos=b.filter(x=>x.marcas===10)
  assert.equal(dos.length,2)
  assert(dos.every(x=>x.antes===554&&x.intervalos.at(-1).join('.')==='553'))
 }
 return datos
}
if(require.main===module)console.log(JSON.stringify(comprobar(),null,2))
module.exports={buscar,calcular,comprobar}

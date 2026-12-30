'use strict'
const {grupos,interiores}=require('./muestra.cjs')
const {sum,prom,red,lados,preparar,auc,macro,cupo,resumen}=require('./modelo.cjs')
const assert=require('node:assert/strict')
const primera=i=>i<6?0:1
const datos=lados(grupos),porLinea=preparar(datos),z=porLinea.estimar()
const filas=require('node:fs').readFileSync(__dirname+'/sitios.tsv','utf8').trim().split(/\r?\n/).slice(1)
assert.equal(filas.length,z.flat().length)
let u=0
z.forEach((f,i)=>{
 const w=cupo(f)
 f.forEach((t,j)=>{
  const a=grupos[i][j]
  assert.equal([a.id,a.k,t.s,t.y,red(w[j])].join('\t'),filas[u++])
 })
})
const separar=preparar(datos,primera).estimar()
const lite=(x,k='s')=>{
 const {por,...r}=resumen(x,k)
 return r
}
function filtrar(sc,p){
 return sc.map((f,i)=>f.filter((t,j)=>p(t,i,j)))
}
const literal=preparar(grupos.map(f=>f.map(({ll,rr,y})=>({l:ll,r:rr,y})))).estimar()
const evitar=a=>![a.ll,a.rr].some(v=>/^(128|021h|022h)/.test(v))
const control=preparar(lados(grupos.map(f=>f.filter(evitar)))).estimar()
const sinRep=filtrar(z,t=>!t.previos)
const plano=preparar(lados(interiores)).estimar()
const desglosar=(x,id)=>lite(filtrar(x,(_,i)=>primera(i)===id))
const por76=flag=>lite(filtrar(z,(_,i,j)=>grupos[i][j].tras===flag))
const incluidos=interiores.flat()
const resultados={
 porLinea:lite(z),izquierda:lite(z,'izq'),derecha:lite(z,'der'),rareza:lite(z,'raro'),
 secciones:{global:lite(separar),evaluarInicio:desglosar(separar,0),evaluarFinal:desglosar(separar,1),
   por:resumen(separar).por},
 porLineaEnInicio:desglosar(z,0),porLineaEnFinal:desglosar(z,1),
 nuevos:lite(sinRep),literales:lite(literal),sinElevados:lite(control),
 con076:por76(true),sin076:por76(false),
 componentes:{...lite(plano),fusion:incluidos.filter(a=>a.pasos>1).length,
  interiores:incluidos.filter(a=>!a.pasos).length,barrasEnFusion:sum(incluidos.filter(a=>a.pasos>1).map(a=>a.marcas)),
  maxMarcas:Math.max(...incluidos.map(a=>a.marcas))}
}
// Control exploratorio de la ponderación, posterior al resultado principal.
function pesos(a){
 const q=a.map(f=>{let b=sum(f.map(t=>t.y));return {b,p:b*(f.length-b),v:auc(f)}}).filter(q=>q.v!==null)
 return ['b','p'].map(k=>sum(q.map(t=>t[k]*t.v))/sum(q.map(t=>t[k])))
}
const w=pesos(z),mayores=[0,0]
let seed=619,ge=0
for(let i=0;i<4999;i++){
 const v=porLinea.marcas.map(m=>{
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
  const j=Math.floor((seed>>>0)*m.length/4294967296)
  return m.slice(j).concat(m.slice(0,j))
 })
 const sim=porLinea.estimar(v,false)
 const h=sum(sim.map(f=>sum(cupo(f).map((w,j)=>w*f[j].y))))
 if(h>=resultados.porLinea.halladas-1e-10)ge++
 pesos(sim).forEach((x,j)=>{if(x>=w[j]-1e-12)mayores[j]++})
}
resultados.ponderacion=w.map((a,i)=>({criterio:['por barra','por par'][i],auc:red(a),ge:mayores[i],cola:(1+mayores[i])/5000}))
resultados.revision={ge,cola:(ge+1)/5000}
if(require.main===module)console.log(JSON.stringify(resultados,null,2))

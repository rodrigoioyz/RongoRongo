'use strict'
// R221. El JSON externo conserva las corridas y los resúmenes de 200 permutaciones.
// El resultado compacto permite verificar los recuentos sin publicar los adjuntos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const hash=x=>require('node:crypto').createHash('sha256').update(x).digest('hex')
const leer=f=>fs.readFileSync(f,'utf8').trimEnd()
const firma='8da9f4207f64ba1585775eecb3f2d73f97efdaed745a4d3e7bfbc9a9d420405e'
const salida=path.join(__dirname,'controlRegistro.json')
const versiones=['bruto','estricto'],modelos=['anterior','cualquiera'],niveles=[0,.25,.5,.75]
const clave=a=>[a.edicion,a.conjunto,a.version,a.modelo,a.lambda].join('/')
const rec=x=>+x.toFixed(3)
const tasa=n=>n===5 ? .12 : n===25 ? .62 : +(n/40).toFixed(2)
const ordenar=a=>[...a].sort((u,v)=>u-v)
function auditar(archivo,previo){
 const texto=leer(archivo)
 assert.equal(hash(texto),firma)
 const {config,observado,sensibilidad,simulaciones:S}=JSON.parse(texto)
 assert.deepEqual(config,{conjuntos:{todas:'ABCE','A y B':'AB','C y E':'CE'},lambdas:niveles,
  modelos,simulaciones:40,semilla:20,permutaciones:200,procesos:2,cola:.05})
 assert.equal(S.length,640)
 assert.equal(observado.length,12)
 assert.equal(sensibilidad.length,96)
 const indice=new Map(sensibilidad.map(r=>[clave(r),r]))
 const filas=[]
 for(const e of [0,1])for(const conjunto of Object.keys(config.conjuntos))for(const version of versiones){
  const medido=observado.find(r=>r.edicion===e+1&&r.conjunto===conjunto&&r.version===version)
  assert(medido)
  const nulo=ordenar(S.filter(([j,,l])=>j===e&&l===0).map(r=>r[3][conjunto][version][0]))
  assert.equal(nulo.length,80)
  const piso=nulo.at(-4)
  for(const modelo of modelos)for(const lambda of niveles){
   const base={edicion:e+1,conjunto,version,modelo,lambda}
   const datos=S.filter(([j,m,l])=>j===e&&m===modelo&&l===lambda)
   assert.equal(datos.length,40)
   const [x,y]=[3,4].map(k=>datos.map(r=>{
    const [u,n]=r[k][conjunto][version]
    assert(Number.isFinite(u)&&Number.isInteger(n)&&n>0)
    return u
   }))
   const a=ordenar(y),corte=a[37]+.05*(a[38]-a[37])
   const aciertos=x.filter(t=>t>corte).length
   const fila=indice.get(clave(base))
   assert.equal(rec(x.reduce((s,t)=>s+t,0)/40),fila.aumento)
   assert.equal(tasa(aciertos),fila.deteccion)
   // El dato observado solo figura con tres decimales. Conservar un intervalo.
   const posibles=[-.0005,.0005].map(b=>x.filter(t=>t<=medido.aumento+b).length)
   assert(fila.tan_bajo>=posibles[0]&&fila.tan_bajo<=posibles[1])
   const porRango=lambda===0?null:x.filter(t=>(1+nulo.filter(v=>v>=t).length)/81<=.05).length
   if(lambda>0)assert.equal(porRango,x.filter(t=>t>piso).length)
   filas.push({...fila,aciertos,porRango,posibles,umbral95:+corte.toFixed(9),cuartoNulo:+piso.toFixed(9)})
  }
 }
 let cotejadas=0
 if(previo){
  const txt=leer(previo)
  assert.equal(hash(txt),'6d28aac509984f2044adbcd1dba4f5bd120eadcc30e4101785609805c99540a6')
  const R=JSON.parse(txt).simulaciones.filter(r=>r[2]<1)
  assert.equal(R.length,S.length)
  for(const [j,r] of R.entries()){
   assert.deepEqual(r.slice(0,3),S[j].slice(0,3))
   for(const k of [3,4])for(const v of versiones)assert.equal(r[k][v],S[j][k].todas[v][0])
   cotejadas++
  }
 }
 return {firma,config,observado,cotejadas,filas}
}
function rangos(r,conjunto){
 return niveles.map(l=>modelos.map(m=>{
  const a=r.filas.filter(t=>t.lambda===l&&t.modelo===m&&t.conjunto===conjunto)
  assert.equal(a.length,4)
  return ['aciertos','porRango'].map(k=>{
   const z=a.map(t=>t[k])
   return z.includes(null)?null:[Math.min(...z),Math.max(...z)]
  })
 }))
}
function comprobar(r=JSON.parse(leer(salida))){
 assert.equal(r.firma,firma)
 assert.equal(r.cotejadas,640)
 assert.equal(new Set(r.filas.map(clave)).size,96)
 assert.equal(r.observado.length,12)
 for(const f of r.filas){
  assert.equal(tasa(f.aciertos),f.deteccion)
  assert(f.posibles[0]<=f.tan_bajo&&f.posibles[1]>=f.tan_bajo)
 }
 const a=rangos(r,'A y B')
 assert.deepEqual(a[3],[[[34,40],[40,40]],[[22,29],[14,33]]])
 assert.deepEqual(a[2],[[[21,24],[24,32]],[[7,13],[9,13]]])
 assert.deepEqual(rangos(r,'todas')[3][1][1],[25,36])
 return r
}
if(require.main===module){
 const r=process.argv[2]?auditar(process.argv[2],process.argv[3]):comprobar()
 if(r.cotejadas)comprobar(r)
 console.log(JSON.stringify(r,null,2))
}
module.exports={comprobar,auditar,rangos}

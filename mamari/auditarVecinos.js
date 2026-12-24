'use strict'
// R210–R211. Auditar los resultados guardados sin generar datos ni importar pruebas_metoro.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const hash=require('node:crypto').createHash
const firma='6d28aac509984f2044adbcd1dba4f5bd120eadcc30e4101785609805c99540a6'
const segunda='19123d0f1b479e6fe41fdd67a5b1f37e9bceb0469b1b5c95b8d9f3a4e2d37a50'
const destino=path.join(__dirname,'sensibilidadMetoro.json')
const destinoLocal=path.join(__dirname,'sensibilidadReplica.json')
const modelos=['anterior','cualquiera'], versiones=['bruto','estricto'], niveles=[0,.25,.5,.75,1]
const anterior=[[.036,.029],[.037,.024]] // tabla de la prueba base, redondeada
// Metoro reevaluado con las mismas funciones que las simulaciones, antes de redondear.
const muestra=[[.03808423506208314,.032653529771993484],[.036580220215792714,.023605238860270605]]
const media=x=>x.reduce((a,b)=>a+b,0)/x.length
const ordenar=x=>[...x].sort((a,b)=>a-b)
function cuantil(x,p){
 const a=ordenar(x),j=p*(a.length-1),lo=Math.floor(j)
 return a[lo]+(j-lo)*(a[Math.ceil(j)]-a[lo])
}
function tasa(n){
 // En tasas sobre 40, 1/8 y 5/8 son empates binarios que Python redondea al par inferior.
 if(n===5||n===25)return (n*2.5-.5)/100
 return Number((n/40).toFixed(2))
}
const rec=x=>Number(x.toFixed(3))
function auditar(f){
 const bytes=fs.readFileSync(f,'utf8').trimEnd()
 const sha256=hash('sha256').update(bytes).digest('hex')
 assert([firma,segunda].includes(sha256),'El archivo difiere de los dos JSON auditados')
 const {config,resumen,simulaciones:S}=JSON.parse(bytes)
 assert.deepEqual(config,{lambdas:niveles,modelos,simulaciones:40,semilla:20,procesos:sha256===firma?2:7,cola:.05})
 assert.equal(S.length,800)
 assert.equal(resumen.length,40)
 const filas=[]
 for(const e of [0,1])for(const [v,version] of versiones.entries()){
  const nulo=ordenar(S.filter(([j,,l])=>j===e&&l===0).map(r=>r[3][version]))
  assert.equal(nulo.length,80)
  assert.equal(new Set(nulo).size,80)
  const umbral=nulo.at(-4)
  for(const modelo of modelos)for(const lambda of niveles){
   const parte=S.filter(([j,m,l])=>j===e&&m===modelo&&l===lambda)
   assert.equal(parte.length,40)
   const [x,y]=[3,4].map(k=>parte.map(r=>r[k][version]))
   assert([...x,...y].every(Number.isFinite))
   const mu=media(x),sd=Math.sqrt(media(x.map(z=>(z-mu)**2)))
   const corte=cuantil(y,1-config.cola),aciertos=x.filter(z=>z>corte).length
   const clave={edicion:e+1,modelo,lambda,version}
   const orig=resumen.filter(r=>Object.keys(clave).every(k=>r[k]===clave[k]))
   assert.equal(orig.length,1)
   assert.deepEqual(orig[0],{...clave,aumento:rec(mu),sd:rec(sd),aumento_intercambio:rec(media(y)),
     corte:rec(corte),deteccion:tasa(aciertos)})
   const bajos=x.filter(z=>z<=muestra[e][v]).length
   const bajosAntes=x.filter(z=>z<=anterior[e][v]).length
   // Calibración exploratoria por rango. El conjunto nulo no se puntúa contra sí mismo.
   const porRango=lambda===0?null:x.filter(z=>(1+nulo.filter(t=>t>=z).length)/81<=.05).length
   if(lambda>0)assert.equal(porRango,x.filter(z=>z>umbral).length)
   filas.push({...orig[0],aciertos,bajosAntes,bajos,umbralNulo:Number(umbral.toFixed(9)),porRango})
  }
 }
 return {sha256,config,anterior,muestra,filas}
}
function rangos(r){
 const rango=x=>[Math.min(...x),Math.max(...x)]
 return niveles.map(l=>{
  const a=r.filas.filter(f=>f.lambda===l)
  const par=k=>modelos.map(m=>rango(a.filter(f=>f.modelo===m).map(f=>f[k])))
  return {lambda:l,original:par('aciertos'),porRango:l===0?null:par('porRango'),
   bajosAntes:rango(a.map(f=>f.bajosAntes)),bajos:rango(a.map(f=>f.bajos))}
 })
}
function comprobar(r=JSON.parse(fs.readFileSync(destino,'utf8'))){
 assert([firma,segunda].includes(r.sha256))
 assert.deepEqual(r.muestra,muestra)
 assert.deepEqual(r.anterior,anterior)
 assert.equal(r.filas.length,40)
 assert.equal(new Set(r.filas.map(f=>[f.edicion,f.version,f.modelo,f.lambda].join('/'))).size,40)
 for(const f of r.filas){
  assert.equal(f.deteccion,tasa(f.aciertos))
  assert(Number.isInteger(f.bajos)&&f.bajos>=0&&f.bajos<=40)
  assert(f.lambda===0?f.porRango===null:Number.isInteger(f.porRango)&&f.porRango>=0&&f.porRango<=40)
 }
 const a=rangos(r)
 if(r.sha256===segunda){
  assert.deepEqual(a.map(x=>x.bajos),[[2,19],[4,20],[0,7],[0,1],[0,0]])
  assert.deepEqual(a.map(x=>x.original),[[[0,7],[2,7]],[[15,19],[5,12]],[[32,36],[17,28]],[[40,40],[34,37]],[[40,40],[40,40]]])
  return a
 }
 assert.deepEqual(a.map(x=>x.original),[[[3,11],[2,12]],[[9,15],[5,13]],[[36,39],[19,29]],[[40,40],[35,40]],[[40,40],[40,40]]])
 assert.deepEqual(a.map(x=>x.porRango),[null,[[6,14],[1,5]],[[26,37],[4,19]],[[40,40],[25,36]],[[40,40],[39,40]]])
 assert.deepEqual(a.map(x=>x.bajosAntes),[[3,18],[3,21],[0,8],[0,1],[0,0]])
 assert.deepEqual(a.map(x=>x.bajos),[[3,20],[3,22],[0,8],[0,1],[0,0]])
 return a
}
if(require.main===module){
 if(process.argv[2]){
  const r=auditar(process.argv[2])
  comprobar(r)
  if(process.argv[3]==='--json')process.stdout.write(JSON.stringify(r,null,2)+'\n')
  else {
   assert.deepEqual(r,JSON.parse(fs.readFileSync(r.sha256===firma?destino:destinoLocal,'utf8')))
   console.log('800 simulaciones y 40 resúmenes verificados con el archivo de origen.')
   console.log(JSON.stringify(rangos(r),null,2))
  }
 }else{
  console.log('Control de agregados publicados. Para cotejar las 800 simulaciones, pasar la ruta del JSON de origen.')
  console.log(JSON.stringify({referencia:comprobar(),local:comprobar(JSON.parse(fs.readFileSync(destinoLocal,'utf8')))},null,2))
 }
}
module.exports={auditar,rangos,comprobar}

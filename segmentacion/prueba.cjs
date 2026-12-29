'use strict'
const {grupos}=require('./muestra.cjs')
const {red,prom,lados,preparar,macro,cupo,resumen}=require('./modelo.cjs')
const {estimar,marcas}=preparar(lados(grupos))
const pred=estimar(),base=macro(pred)
let x=619
const rng=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}
const resultados=[]
for(let i=0;i<4999;i++){
 const z=marcas.map(m=>{
  const d=Math.floor(rng()*m.length)
  return m.slice(d).concat(m.slice(0,d))
 })
 resultados.push(macro(estimar(z,false)))
}
const ge=resultados.filter(y=>y>=base-1e-12).length
resultados.sort((a,b)=>a-b)
const referencia={semilla:619,replicas:resultados.length,media:red(prom(resultados)),
 q025:red(resultados[124]),q975:red(resultados[4874]),ge,cola:(ge+1)/5000}
const filas=pred.map((f,i)=>{
 const w=cupo(f)
 return f.map(({s,y},j)=>[grupos[i][j].id,grupos[i][j].k,s,y,red(w[j])])
})
const resumenPrincipal=resumen(pred)
const rotulo=['linea','campoDerecho','puntuacion','barra','cuota']
if(require.main===module){
 if(process.argv.includes('--sitios'))console.log([rotulo,...filas.flat()].map(t=>t.join('\t')).join('\n'))
 else console.log(JSON.stringify({resumenPrincipal,referencia},null,2))
}
module.exports={resumenPrincipal,referencia,filas}

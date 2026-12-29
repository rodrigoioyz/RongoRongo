'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict')
const {D1,D2}=require('../baston/listaHP.json')
const componentes=(e,p)=>e.filas.map(t=>t[p][3].flatMap(g=>g.split('.').map(Number)))
const leg=x=>x>0&&x!==999
function* ordenes(a){
 if(!a.length){yield [];return}
 for(const j of a)for(const p of ordenes(a.filter(k=>k!==j)))yield [j,...p]
}
// B472. Un par de signos vale un punto como maximo. No emparejar lagunas.
function lcs(x,y){
 const f=Array(y.length+1).fill(0)
 for(const a of x){
  let ant=0
  for(let j=1;j<=y.length;j++){
   const t=f[j]
   f[j]=leg(a)&&a===y[j-1]?ant+1:Math.max(f[j-1],t)
   ant=t
  }
 }
 return f[y.length]
}
function analizar(e){
 const H=componentes(e,'H'),P=componentes(e,'P')
 const matriz=H.map(h=>P.map(p=>lcs(h,p)))
 const id=H.map((_,j)=>j)
 function medir(retirar=-1){
  const a=id.filter(i=>i!==retirar),dist={},forzar=a.map(()=>-1)
  const puntuar=u=>a.reduce((s,i,k)=>s+matriz[i][u[k]],0)
  const actual=puntuar(a)
  let max=-1,ej=[]
  for(const u of ordenes(a)){
   const t=puntuar(u)
   dist[t]=(dist[t]||0)+1
   u.forEach((j,k)=>{if(j!==a[k])forzar[k]=Math.max(forzar[k],t)})
   if(t>max){ej=[];max=t}
   if(t===max&&ej.length<10)ej.push(u.map(k=>k+1))
  }
  return {retirar:retirar+1,actual,max,empates:dist[max],ej,forzar,dist,total:Object.values(dist).reduce((a,b)=>a+b,0)}
 }
 const total=medir(),sin=id.map(k=>medir(k))
 assert.equal(total.total,5040)
 assert.ok(sin.every(t=>t.total===720))
 return {H,P,matriz,total,sin}
}
salida('ordenSerieHP',{datos:[D1,D2].map(analizar)})

'use strict'
// Evalúa la estabilidad de la localización. Ninguna fila mide dedos.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const p = JSON.parse(fs.readFileSync(__dirname+'/perfilesHv6.json','utf8').replace(/^\ufeff/,''))
for(const [k,w] of Object.entries({H:1414,H1:1414,H2:1414,T:1000,G:816})) assert.equal(p[k].length,w)
const filtro=(v,r)=>v.map((t,i)=>i<r||i+r>=v.length ? 0 : t - v.slice(i-r,i+r+1).reduce((a,b)=>a+b,0)/(2*r+1))
function corr(a,b,ix,x,k) {
 let I=0,J=0,II=0,JJ=0,IJ=0,n=ix.length
 for(let j of ix){
   const t=x-k*(j-336),i=Math.floor(t),u=a[j],v=b[i]+(t-i)*(b[i+1]-b[i])
   I+=u; J+=v; II+=u*u; JJ+=v*v; IJ+=u*v
 }
 return (n*IJ-I*J)/Math.sqrt((n*II-I*I)*(n*JJ-J*J))
}
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const izq=seq(252,313),der=seq(359,420),resultados=[]
for(const perfil of ['G','H','H1','H2'])for(const radio of [4,8]){
 const g=perfil==='G',a=filtro(p.T,radio),b=filtro(p[perfil],Math.round((g ? 0.8 : 1.25)*radio))
 const todos=[]
 for(const x of g?seq(496,554):seq(870,960)){
   for(const k of g?seq(68,94):seq(107,149)){
     const izquierda=corr(a,b,izq,x,k/100),derecha=corr(a,b,der,x,k/100)
     todos.push({x,escala:k/100,izquierda,derecha,media:(izquierda+derecha)/2})
   }
 }
 const ajuste={perfil,radio}
 for(const f of ['izquierda','derecha','media']){
   todos.sort((a,b)=>Math.abs(b[f])-Math.abs(a[f]))
   const mejor=todos[0],alternativa=todos.find(t=>Math.abs(t.x-mejor.x)>=12)
   ajuste[f]={mejor,alternativa}
 }
 resultados.push(ajuste)
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(resultados,require('./registroHv6.json'))
 console.log('OK registroHv6')
}else console.log(JSON.stringify(resultados,null,2))

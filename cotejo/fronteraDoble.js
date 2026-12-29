'use strict'
const {salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const fuente=require('node:fs').readFileSync(__dirname+'/../experimentos/Prueba_anatomia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(hash,'2c81c509fffbc378b7e7b4a3db3035086b9bd9e6800013159b24e38f90336e36')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// B454. Controles que no usan la voz. No atravesar lineas ni unir ediciones.
function estudiar(m){
 const antes2=[],pares=[],simples=[],inversos=[],cercanos=[]
 for(const [id,l] of m){
  const g=l.map(t=>t.map(Math.abs))
  for(const [j,t]of g.entries()){
   if(!t.length||t.some(x=>x===0||x===999))continue
   const sig=g[j+1],s=sig?.[0],bar=x=>x===1||x===11
   const e={id,G:j+1,t,sig:sig??null}
   if(bar(t.at(-1))&&s===2)antes2.push(e)
   for(let k=1;k<t.length;k++)if(bar(t[k])&&t[k-1]!==t[k]){
    const a=t[k-1],b=t[k],r={...e,a,b,k:k+1}
    if(k>1&&a===t[k-2])pares.push(r)
    else simples.push(r)
   }
   for(let k=0;k<t.length-2;k++){
    if(bar(t[k])&&t[k+1]===t[k+2]&&t[k]!==t[k+1])inversos.push({...e,k:k+1})
   }
   if(t.length>=2&&t.slice(-2).every(x=>x===200)&&s===2)cercanos.push(e)
  }
 }
 const otros=antes2.filter(r=>r.t.join('.')!=='200.200.11')
 function resumen(l){
  return {n:l.length,barra:tabla(l.map(r=>r.t.at(-1))),unida:tabla(l.filter(r=>r.t.length>1).map(r=>r.t.at(-1)))}
 }
 const conAmbas=[...new Set(simples.map(t=>t.a))].filter(x=>[1,11].every(y=>simples.some(t=>t.a===x&&t.b===y)))
 const porBase=Object.fromEntries([...new Set([...conAmbas,...pares.map(t=>t.a)])].sort((a,b)=>a-b).map(x=>[x,tabla(simples.filter(t=>t.a===x).map(t=>t.b))]))
 return {ante2:resumen(antes2),sinConsulta:resumen(otros),antes2,pares,inversos,cercanos,porBase}
}
salida('fronteraDoble',{hash,datos:[D1,D2].map(estudiar)})

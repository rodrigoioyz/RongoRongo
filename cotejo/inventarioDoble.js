'use strict'
const {leer,salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const fuente=require('node:fs').readFileSync(__dirname+'/../experimentos/Prueba_anatomia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(hash,'2c81c509fffbc378b7e7b4a3db3035086b9bd9e6800013159b24e38f90336e36')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// B447. Secuencias maximas de 200, sin saltar incertidumbres ni fin de linea.
// Cada ficha representa una secuencia, no una cantidad de pares solapados.
const T=JSON.parse(leer('tablets.json'))
T.I=Object.fromEntries(leer('I.csv').split('\n').map(t=>t.split(',')))
const alfabetica=Object.values(T).flatMap(t=>Object.entries(t).map(([id,l])=>{
 const u=l.replace(/\*$/,'').split('-').map(v=>v.trim())
 const g=u.map(t=>/^\d+[A-Za-z]*(?:[.:;]\d+[A-Za-z]*)*$/.test(t)?t.match(/\d+/g).map(Number):[0])
 return [id,g,u]
}))
function estudiar(m){
 const rachas=[],dudosos=[]
 for(const [id,g,letras]of m){
  const u=letras||g.map(t=>t.map(Math.abs).join('.'))
  const c=g.flatMap((t,i)=>t.length?t.map((v,j)=>({x:Math.abs(v),i,j})):[{x:0,i,j:0}])
  if(letras)for(const [k,t]of u.entries())if(g[k].includes(0)&&/200/.test(t))dudosos.push([id,k+1,t])
  for(let i=0;i<c.length;i++){
   if(c[i].x!==200||c[i-1]?.x===200)continue
   let j=i
   while(c[j]?.x===200)j++
   const n=j-i,a=c[i],b=c[j-1],s=c[j],q=c[j+1]
   const fin=!s?'borde':[0,999].includes(s.x)?'duda':s.i===b.i?'unido':'separado'
   const barra=[1,11].includes(s?.x)?s.x:null
   rachas.push({id,G:a.i+1,parte:a.j+1,n,unidos:a.i===b.i,fin,barra,sigue:s?.x??null,
    posterior:q?.x??null,grupoCompleto:a.j===0&&a.i===b.i&&s?.i===b.i&&s.j===g[b.i].length-1,
    entorno:u.slice(Math.max(0,a.i-1),b.i+3)})
  }
 }
 function resumen(l){
  const b=l.filter(t=>t.barra)
  return {n:l.length,fin:tabla(l.map(t=>t.fin)),barras:tabla(b.map(t=>t.fin+'_'+t.barra)),
   barrasAnte2:tabla(b.filter(t=>t.posterior===2).map(t=>t.fin+'_'+t.barra))}
 }
 return {lineas:m.length,simples:resumen(rachas.filter(t=>t.n===1)),dos:resumen(rachas.filter(t=>t.n===2)),
  mas:resumen(rachas.filter(t=>t.n>2)),fichas:rachas.filter(t=>t.n>1||t.barra),dudosos}
}
salida('inventarioDoble',{hash,letras:estudiar(alfabetica),D1:estudiar(D1),D2:estudiar(D2)})

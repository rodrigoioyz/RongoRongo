// B70 · node baston/conciliarBarras.js ruta/I.csv [--verificar]
// J. Gregorio de Souza, santiago-staff, ac2f977e5a2216f9dcff2699b19578f9e9ac85fc
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const csv=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const sha256=require('node:crypto').createHash('sha256').update(csv).digest('hex')
assert.equal(sha256,'d7f90f96b34a4c10c53195837b3789cba8b41f4ce31ee41c0d530c5dd8760ce0')
const pares=require('./barras076.json').pares
const lineas=Object.fromEntries(csv.trim().split('\n').map(l=>{
 const [id,s]=l.split(',')
 return ['I'+Number(id.slice(2)),s.split('-')]
}))
// Solo para alinear. Las dudas, variantes y adiciones siguen visibles en los datos literales.
function clave(s){
 return s.replace(/\([^)]*\)/g,'').replace(/\.{3,}/g,'_000_').match(/\d+/g)?.map(Number).join('.')??'?'
}
function emparejar(A,B){
 const c=Array.from({length:A.length+1},()=>Array(B.length+1).fill(0))
 for(let i=A.length-1;i>=0;i--)for(let j=B.length-1;j>=0;j--){
  c[i][j]=Math.max(c[i+1][j],c[i][j+1],A[i]===B[j]?1+c[i+1][j+1]:0)
 }
 // Enumerar todas las listas maximas de coincidencias, sin contar los
 // distintos órdenes de saltarse dos huecos como alineaciones diferentes.
 function soluciones(i,j){
  if(!c[i][j])return [[]]
  let r=[]
  for(let x=i;x<A.length;x++)for(let y=j;y<B.length;y++)
   if(A[x]===B[y]&&c[i][j]===1+c[x+1][y+1])
    for(const z of soluciones(x+1,y+1))r.push([[x,y],...z])
  return r
 }
 return soluciones(0,0)
}
const filas=[],discrepancias=[],coincidencias=[],tipos={}
for(const [id,str] of Object.entries(pares)){
 const a=str.split(' ').filter(Boolean)
 const b=[],g=lineas[id]
 for(const [i,v]of g.entries()){
  if(!v.includes('999'))continue
  const m=v.match(/^(999[ht]?)(?:\.(.+))?$/)
  assert(m&&i>0&&i+1<g.length)
  const tipo=m[2]?'unida':m[1]
  tipos[tipo]=(tipos[tipo]??0)+1
  b.push({pos:i+1,marca:v,antes:g[i-1],despues:m[2]||g[i+1]})
 }
 const k=a.map(p=>p.split('/').map(clave).join('/'))
 const l=b.map(p=>clave(p.antes)+'/'+clave(p.despues))
 const soluciones=emparejar(k,l)
 assert.equal(soluciones.length,1)
 const links=soluciones[0]
 const soloB=a.flatMap((v,i)=>links.some(x=>x[0]===i)?[]:[i+1])
 const soloCSV=b.flatMap((v,j)=>links.some(x=>x[1]===j)?[]:[j+1])
 filas.push({id,impreso:a.length,csv:b.length,comunes:links.length,soloB,soloCSV})
 for(let n of soloB){
  const q=k[n-1]
  const tramos=g.flatMap((v,i)=>i>0&&i+1<g.length&&clave(g[i-1])+'/'+clave(g[i+1])===q?[{pos:i+1,centro:v,tramo:g.slice(i-2,i+3)}]:[])
  discrepancias.push({id,impreso:n,par:a[n-1],tramos})
 }
 for(let m of soloCSV)discrepancias.push({id,csv:m,...b[m-1]})
 for(const [i,j] of links)coincidencias.push({id,impreso:i+1,par:a[i],csv:j+1,...b[j]})
}
const claros=coincidencias.filter(x=>!/[?]|\.\./.test(x.par))
const indicador=pos=>claros.filter(x=>/\.76$/.test(x.par.split('/')[pos])).length
const resumen={impreso:filas.reduce((s,r)=>s+r.impreso,0),csv:filas.reduce((s,r)=>s+r.csv,0),tipos,comunes:coincidencias.length,legiblesB31:claros.length,antes:indicador(0),despues:indicador(1)}
assert.equal(resumen.impreso+resumen.csv,2*resumen.comunes+discrepancias.length)
const salida={sha256,resumen,filas,discrepancias,coincidencias}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require(path.join(__dirname,'conciliarBarras.json')))
 console.log('B70 OK',resumen)
}else console.log(JSON.stringify(salida))

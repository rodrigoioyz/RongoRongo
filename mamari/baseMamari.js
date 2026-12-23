'use strict'
// R192. Conservar el orden de los dos soportes y la numeración desde uno.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(
 leer('../experimentos/Viento_lluvia.js').match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const id=(cara,n)=>'C'+cara+n
const cara=(c)=>Array.from({length:14},(_,i)=>id(c,i+1))
const orden=[...cara('a'),...cara('b')], voz=[...cara('b'),...cara('a').reverse()]
function unica(arr,l){
 const filas=arr.filter(x=>x[0]===l)
 assert.equal(filas.length,1,l)
 return filas[0]
}
for(const o of O)assert.deepEqual(o.filter(x=>x[0].startsWith('C')).map(x=>x[0]),voz)
const fichas=orden.map(l=>{
 const W=unica(O[0],l)[1]
 const [D1,D2]=[0,1].map(d=>{
  const [,w,g]=unica(O[d],l)
  assert.deepEqual(w,W,l)
  assert.deepEqual(g,unica(M[d],l)[1],l)
  return g
 })
 return {l,n:Number(l.slice(2)),cara:l[1],turno:voz.indexOf(l)+1,W,D1,D2}
})
const sumar=(f,fn)=>f.reduce((a,x)=>a+fn(x),0)
function cuenta(f){
 const total=fn=>sumar(f,fn)
 return ['D1','D2'].map(d=>({
  lineas:f.length,grupos:total(x=>x[d].length),componentes:total(x=>x[d].flat().length),
  ceros:total(x=>x[d].flat().filter(y=>!y).length),segmentos:total(x=>x.W.length),
  ids:total(x=>x.W.flat().length)
 }))
}
assert.deepEqual(cuenta(fichas),[
 {lineas:28,grupos:770,componentes:999,ceros:53,segmentos:802,ids:2386},
 {lineas:28,grupos:780,componentes:999,ceros:69,segmentos:802,ids:2386}
])
const fila=l=>fichas.find(x=>x.l===l)
assert.equal(fila('Cb4').W[13][0],640)
assert.deepEqual(fila('Ca14').D1.slice(16).flat(),[290,1,290,20,290,95,1,290,683,1,290])
const par=(x,fn)=>[x.D1,x.D2].map(fn).join(' / ')
const resumen=[
 '# R192 · Los dos órdenes de Mamari','',
 'Una línea de madera, una línea del dibujo y una serie de palabras pueden tener divisiones distintas. Aquí se conserva la numeración de las 28 líneas. Para consultar el recitado en su orden histórico se empieza por Cb1, se sigue hasta Cb14 y se vuelve de Ca14 a Ca1. El orden de la tabla facilita localizar signos y no presupone dónde comenzaba el texto antiguo.','',
 'La columna **Turno** sigue el [índice del testimonio de Metoro](https://www.kohaumotu.org/rongorongo_org/metoro/index.html). **G** cuenta grupos, **C** posiciones de componentes y **?** las posiciones codificadas con cero, incluidas en C. **W** cuenta segmentos del registro oral. Cada par da D1 y D2, las dos matrices del proyecto.','',
 '| Línea | Turno | G | C | ? | W |','|---|---:|---:|---:|---:|---:|',
 ...fichas.map(x=>'| '+[x.l,x.turno,par(x,g=>g.length),par(x,g=>g.flat().length),par(x,g=>g.flat().filter(y=>!y).length),x.W.length].join(' | ')+' |'),
 '| **Total** | | 770 / 780 | 999 / 999 | 53 / 69 | 802 |','',
 'Las sumas iguales ocultan diferencias de longitud en '+fichas.filter(x=>x.D1.flat().length!==x.D2.flat().length).map(x=>x.l).join(', ')+'. En Ca8, por ejemplo, D2 tiene cinco posiciones más. Un cero representa una indeterminación de la matriz. El número de signos perdidos en la madera sigue abierto.','',
 'Los 802 segmentos reproducen la división de trabajo en ambas matrices. Incluyen Cb4 W14 con una indicación de tachadura. En [Cb1](https://www.kohaumotu.org/rongorongo_org/metoro/cb01.html) hay una advertencia de registro abreviado. Una repetición del texto oral entre D1 y D2 es el mismo testimonio contado una sola vez.','',
 'Para cotejar, ejecutar desde la raíz del repositorio "node mamari/baseMamari.js". Se verifica cada serie de grupos de [la matriz del proyecto](../experimentos/Viento_lluvia.js) contra su copia junto al recitado y se comprueba que las dos listas de segmentos coincidan. Consultar también la [transliteración con variantes](https://kohaumotu.org/rongorongo_org/translit/mamari.html), el [facsímil de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=22) y las [referencias](../docs/BIBLIOGRAFIA.md).',''
].join('\n')
if(require.main===module){
 if(process.argv.includes('--escribir'))fs.writeFileSync(path.join(__dirname,'baseMamari.md'),resumen)
 assert.equal(leer('baseMamari.md'),resumen)
 console.log(cuenta(fichas))
}
module.exports={fichas,fila,cuenta,resumen,leer}

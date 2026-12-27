// B72. node baston/concordarEntradas.js I.csv I_stanzas.txt [--verificar]
// Archivo de trabajo de J. Gregorio de Souza ac2f977e5a2216f9dcff2699b19578f9e9ac85fc.
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const b70=require('./conciliarBarras.json')
function cargar(file,hash){
 const s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n')
 assert.equal(crypto.createHash('sha256').update(s).digest('hex'),hash)
 return s.trim().split('\n')
}
const hashTXT='9ef49596e9fbbe0f25626dfd04432cf8654fc84b4236845c55d03d94dc4f054c'
const lineas=cargar(process.argv[2],b70.sha256),est=cargar(process.argv[3],hashTXT)
const C=[],E=[]
for(const l of lineas){
 const [linea,s]=l.split(','),g=s.split('-')
 for(const [j,v] of g.entries()){
  if(!v.includes('999'))continue
  const [,tipo,resto]=v.match(/^(999[ht]?)(?:\.(.*))?$/)
  const id='I'+Number(linea.slice(2)),pos=j+1
  const impreso=b70.coincidencias.find(x=>x.id===id&&x.pos===pos)?.impreso??null
  C.push({id,pos,impreso,campo:v,tipo,izq:g[j-1],der:resto||g[j+1]})
 }
}
for(const [i,s] of est.entries()){
 const g=s.split('-')
 if(!s.includes('999'))continue
 assert.equal(g.filter(v=>v.includes('999')).length,1)
 assert.match(g.at(-1),/^999[ht]?$/)
 E.push({fila:i+1,tipo:g.at(-1),izq:g.at(-2),der:est[i+1]?.split('-')[0]})
}
// Cada marca de las estrofas debe aparecer en orden en el CSV.
// Ni el vecino derecho ni el tamaño de la estrofa eligen la solución.
const soluciones=[]
function buscar(i,j,ruta){
 if(j===E.length){soluciones.push(ruta);return}
 for(let k=i;k<=C.length-(E.length-j);k++)
  if(C[k].tipo===E[j].tipo&&C[k].izq===E[j].izq)buscar(k+1,j+1,ruta.concat(k))
}
buscar(0,0,[])
assert.equal(soluciones.length,1)
const m=soluciones[0],mapa=C.map((c,k)=>{
 const e=E[m.indexOf(k)]
 return {...c,fila:e?.fila??null,derechaTXT:e?.der??null}
})
const dentro=mapa.filter(x=>x.fila!==null)
const resumen={lineasCSV:lineas.length,filasTXT:est.length,marcasCSV:C.length,marcasTXT:E.length,
 emparejamientos:soluciones.length,ambosFlancos:dentro.filter(x=>x.der===x.derechaTXT).length,
 soloIzquierdo:dentro.filter(x=>x.der!==x.derechaTXT).length,
 campoIndependiente:dentro.filter(x=>x.tipo===x.campo).length,
 conBarraImpreso:dentro.filter(x=>x.impreso!==null).length}
const salida={hashCSV:b70.sha256,hashTXT,resumen,mapa}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require('./concordarEntradas.json'))
 console.log('B72 OK',resumen)
}else console.log(JSON.stringify(salida))

// B99. node baston/fronteras513.js I.csv [--verificar]
// Las coordenadas son campos de I.csv, desde 1, incluidas las barras.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const sha256=require('node:crypto').createHash('sha256').update(src).digest('hex')
const b72=require('./concordarEntradas.json')
assert.equal(sha256,b72.hashCSV)
const b70=require('./conciliarBarras.json')
const arranca=s=>/\d{3}.*076/.test(s)
const esMarca=s=>/^999[ht]?$/.test(s)
const corta=s=>s.n<3
function calcular(){
 const limites=[],finales=[],lineas=[]
 for(const r of src.trim().split('\n')){
  const [etiqueta,texto]=r.split(','),id='I'+Number(etiqueta.slice(2))
  const a=texto.split('-').flatMap((v,i)=>{
   const z=v.match(/^(999[ht]?)\.(.+)$/)
   return (z?[z[1],z[2]]:[v]).map(s=>({s,k:i+1}))
  })
  const ii=a.flatMap((x,i)=>arranca(x.s)?[i]:[])
  const local=[]
  for(const [j,ini]of ii.entries()){
   const fin=ii[j+1]??a.length,seg=a.slice(ini,fin),v=seg.filter(q=>!esMarca(q.s))
   const m=esMarca(seg.at(-1).s)?seg.at(-1).k:null
   const unida=!!m&&a[fin]?.k===m
   const otras=seg.filter(q=>esMarca(q.s)&&q.k!==m).map(x=>x.k)
   const b=m?b72.mapa.find(h=>h.id===id&&h.pos===m):null
   if(m)assert.ok(b)
   const l={id,k:a[ini].k,n:v.length,s:v.map(x=>x.s),m,unida,otras,d:a[fin]?.k??null,x:a[fin]?.s??null,
    impreso:b?.impreso??null,fila:b?.fila??null}
   if(fin===a.length)finales.push(l)
   else{limites.push(l);local.push(l)}
  }
  lineas.push({id,inicios:ii.length,limites:local.length,barras:local.filter(t=>t.m).length,
   brevesSin:local.filter(t=>corta(t)&&!t.m).map(t=>t.k)})
 }
 const porLongitud=Object.fromEntries([...new Set(limites.map(x=>x.n))].sort((a,b)=>a-b).map(n=>{
  const g=limites.filter(x=>x.n===n)
  return [n,{total:g.length,antesDeInicio:g.filter(t=>t.m).length,marcaSeparada:g.filter(t=>t.m&&!t.unida).length,
   comunes:g.filter(t=>t.impreso).length}]
 }))
 const todas=limites.filter(t=>t.m)
 const clave=r=>r.id+'#'+(r.m||r.pos)
 const separadas=todas.filter(t=>!t.unida).map(clave)
 const comunes=todas.filter(t=>t.impreso).map(clave)
 const filas=b72.mapa.filter(t=>t.fila)
 const dif=(a,b)=>({iguales:a.filter(x=>b.includes(x)).length,soloPrimera:a.filter(x=>!b.includes(x)),soloSegunda:b.filter(x=>!a.includes(x))})
 const conjuntos={separadas,comunes,
  sinCompuestaB72:dif(separadas,filas.filter(t=>esMarca(t.campo)).map(clave)),
  comunesB72:dif(comunes,filas.filter(t=>t.impreso).map(clave)),
  entreCriterios:dif(separadas,comunes)}
 const sinFrontera=b72.mapa.filter(x=>!todas.some(y=>clave(y)===clave(x))).map(clave)
 const resumen={entradas:limites.length+finales.length,fronteras:limites.length,conBarra:todas.length,
  cortasSin:limites.filter(t=>corta(t)&&!t.m).length,breves:todas.filter(corta),porLongitud,
  unida:todas.filter(t=>t.unida),soloCSV:todas.filter(t=>!t.impreso),sinFrontera,
  I3a6:lineas.filter(t=>/^I[3-6]$/.test(t.id)).reduce((a,t)=>a+t.brevesSin.length,0)}
 assert.equal(b70.resumen.csv,todas.length+sinFrontera.length)
 return {sha256,resumen,lineas,conjuntos,finales,limites}
}
if(require.main===module){
 const out=calcular()
 if(process.argv.includes('--verificar')){
  assert.deepEqual(out,require('./fronteras513.json'))
  console.log('OK fronteras513.json')
 }else console.log(JSON.stringify(out))
}
module.exports={calcular}

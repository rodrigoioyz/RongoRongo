'use strict'
// node familiaF/cotejo.cjs ../revision/fuentes ../revision/spaelti
// No se usa el sufijo, la agrupación ni la forma de los trazos para alinear.
const assert=require('node:assert/strict')
assert(process.argv[2]&&process.argv[3],'Se requieren las carpetas de fuentes y XML')
const {lineas,agrupar,tabla}=require('../variantes/literal.cjs')
const {cargar}=require('../variantes/trazos.cjs')
const {general}=require('../variantes/rasgos.json')
const bases=new Set(general.porBase.map(t=>t.base))
const pares=new Set(general.por.map(t=>t.o+t.base))
const r=new Map(lineas.filter(t=>'ABCDE'.includes(t.o)).map(t=>[t.id,t.seq]))
const xml=cargar(process.argv[3]).sitios.filter(t=>t.o!=='F').map(t=>({
 ...t,base:t.ok?t.code.slice(0,3):null,forma:t.code,suf:t.code.slice(3)
}))
const x=agrupar(xml,t=>t.id.replace(/0(?=\d$)/,''))
assert.deepEqual([...x.keys()].sort(),[...r.keys()].sort())
const num=t=>t&&t.base&&t.base!=='128'?t.base:null
const dos=t=>['','f'].includes(t.suf)
const b645=t=>pares.has(t.o+t.base)&&dos(t)&&t.n===2
const deF=t=>bases.has(t.base)&&t.suf==='f'
const forzadas=[],resto=[],flancos=[]

// Diagnóstico independiente del centro. Compiten también las ventanas
// con centro ilegible, si los cuatro vecinos se pueden identificar.
function ventanas(a){
 const v=new Map()
 for(let i=2;i+2<a.length;i++){
  const vecinos=[-2,-1,1,2].map(k=>num(a[i+k]))
  if(!vecinos.every(Boolean))continue
  const clave=vecinos.join('.')
  v.set(clave,v.has(clave)?null:a[i])
 }
 return v
}
for(const [id,b] of x){
 const a=r.get(id),n=a.length,m=b.length
 const va=ventanas(a)
 for(const [k,y] of ventanas(b)){
  const t=va.get(k)
  if(num(t)&&num(y))flancos.push({t,y})
 }
 const igual=(i,j)=>num(a[i])&&num(a[i])===num(b[j])
 const matriz=()=>Array.from({length:n+1},()=>new Uint16Array(m+1))
 const iz=matriz(),de=matriz()
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)
  iz[i+1][j+1]=igual(i,j)?iz[i][j]+1:Math.max(iz[i][j+1],iz[i+1][j])
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)
  de[i][j]=igual(i,j)?de[i+1][j+1]+1:Math.max(de[i+1][j],de[i][j+1])
 const mejor=iz[n][m]
 assert.equal(mejor,de[0][0])
 for(const [j,y] of b.entries()){
  if(!num(y))continue
  // ¿Existe un óptimo sin esta posición? ¿Y con qué homólogos?
  let omisible=false
  const posibles=[]
  for(let i=0;i<=n;i++){
   if(iz[i][j]+de[i][j+1]===mejor)omisible=true
   if(i<n&&igual(i,j)&&iz[i][j]+1+de[i+1][j+1]===mejor)posibles.push(a[i])
  }
  if(!omisible&&posibles.length===1)forzadas.push({t:posibles[0],y})
  else resto.push({y,estado:posibles.length?'ambiguo':'sin pareja óptima',posibles:posibles.map(t=>t.ref)})
 }
}
const literal=[...r.values()].flat().filter(num)
const usados=new Set(forzadas.map(v=>v.t.ref))
const misma=({t,y})=>t.forma===y.forma
const en33=({t,y})=>bases.has(y.base)&&t.base===y.base
const breve=({t,y})=>[t.ref,t.forma,y.ref,y.forma]
const muestra=forzadas.filter(({y})=>b645(y))
const formas=forzadas.filter(en33),centros=flancos.filter(en33)
const lisosF=a=>a.filter(({t,y})=>dos(t)&&dos(y))
const faltan=p=>resto.filter(({y})=>p(y)).map(({y,estado,posibles})=>[y.ref,y.forma,estado,posibles])
const salida={
 lineas:r.size,bases:bases.size,combinaciones:pares.size,
 comparables:{rongopy:literal.length,xml:xml.filter(num).length},
 lcs:{forzadas:forzadas.length,porPieza:tabla(forzadas,v=>v.y.o),iguales:forzadas.filter(misma).length,
  en33:formas.length,conDosDibujosBaseOF:tabla(lisosF(formas).filter(v=>v.y.n===2),v=>v.y.suf||'base'),
  cambiosDeEtiqueta:forzadas.filter(v=>!misma(v)).map(breve),
  cambiosDeAislamientoEn33:lisosF(formas).filter(({t,y})=>!!y.simple!==(t.tam===1)).map(breve)},
 muestraB645:{total:xml.filter(b645).length,forzadas:muestra.length,
  porForma:tabla(muestra,v=>v.y.suf||'base'),noForzadas:faltan(b645)},
 alertasFEn33:{rongopy:literal.filter(deF).length,xml:xml.filter(deF).length,
  forzadas:formas.filter(v=>deF(v.y)).length,
  xmlNoForzadas:faltan(deF),
  rongopyNoForzadas:literal.filter(t=>deF(t)&&!usados.has(t.ref)).map(t=>[t.ref,t.forma]),
  sinAmbosDibujos:xml.filter(t=>deF(t)&&t.n<2).map(t=>[t.ref,t.forma,t.n])},
 cuatroVecinos:{centros:flancos.length,mismaBaseEn33:centros.length,
  baseOF:tabla(lisosF(centros),v=>(v.t.suf||'base')+' a '+(v.y.suf||'base')),
  cambianBase:flancos.filter(({t,y})=>t.base!==y.base).map(breve)}
}
assert.equal(r.size,97)
assert.equal(bases.size,33)
assert.equal(pares.size,54)
assert.equal(usados.size,forzadas.length)
assert.equal(forzadas.length+resto.length,salida.comparables.xml)
assert.equal(salida.muestraB645.total,general.por.reduce((s,t)=>s+t.baseN+t.sufN,0))
assert.equal(salida.muestraB645.total,muestra.length+salida.muestraB645.noForzadas.length)
assert.deepEqual([forzadas.length,salida.lcs.iguales,formas.length,muestra.length],[4802,4802,1416,798])
assert.deepEqual([flancos.length,centros.length,lisosF(centros).length],[3636,1089,903])
if(require.main===module)console.log(JSON.stringify(salida,null,2))
module.exports={forzadas,resto,flancos,salida}

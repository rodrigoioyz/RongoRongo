'use strict'
const {assert,agrupar,tabla,centros}=require('./alinear.cjs')
const fs=require('node:fs')
const txt=n=>fs.readFileSync(__dirname+'/'+n,'utf8').trimEnd().replace(/\r\n/g,'\n')
const json=n=>JSON.parse(txt(n+'.json'))
const tsv=n=>{const [h,...a]=txt(n+'.tsv').split('\n');return a.map(x=>Object.fromEntries(x.split('\t').map((v,i)=>[h.split('\t')[i],v])))}
const m=new Map(centros.filter(t=>t.clase!=='O').map(t=>[t.t.ref,t]))
const aristas=tsv('pares').filter(t=>+t.exactas&&m.has(t.a)&&m.has(t.b))
const por=(fn)=>[...agrupar([...m.values()],t=>fn(t.t))].map(([k,g])=>({k,n:g.length,
 f:g.filter(t=>t.clase==='F').length,s:g.filter(t=>t.clase==='S').length,d:g.filter(t=>t.clase==='D').length}))
const piezas=por(t=>t.o),familias=por(t=>t.familia)
function prob(t,nivel){
 const v=nivel==='objeto'?piezas:familias
 const cas=x=>v.find(z=>z.k===m.get(x).t[nivel==='objeto'?'o':'familia'])
 const x=cas(t.a),y=cas(t.b)
 return (x.f*(y.n-y.f)+y.f*(x.n-x.f))/(x.n*(y.n-(x===y?1:0)))
}
function revisar(g){
 const calculo=k=>({con_margen:g.filter(t=>prob(t,k)>0).length,esperados:g.reduce((s,t)=>s+prob(t,k),0)})
 return {pares:g.length,observados:g.filter(t=>t.clases.includes('F')&&t.clases!=='FF').length,
   objeto:calculo('objeto'),familia:calculo('familia'),pares_con_margen:g.filter(t=>prob(t,'objeto')>0).map(t=>[t.a,t.b,t.clases])}
}
const alineacion={principal:revisar(aristas.filter(t=>+t.apto)),dos_por_lado:revisar(aristas.filter(t=>+t.min>=2)),
 uno_por_lado:revisar(aristas.filter(t=>+t.min>=1))}
const I=tsv('puestos').filter(t=>+t.n===3&&/^[FSD][012]$/.test(t.puestos))
function perfiles(a){
 const f=a.filter(t=>t.puestos[0]==='F').length
 const pos=a.map(t=>+t.puestos[1])
 const medir=ix=>{
  // Suma de distancias absolutas de las proporciones por puesto en ambas clases.
  // Enteros con denominador fijo f*(n-f).
  let d=0
  for(let k=0;k<=2;k++){
   const p=ix.filter(i=>pos[i]===k).length
   d+=Math.abs(p*a.length-f*pos.filter(v=>v===k).length)
  }
  return d
 }
 const obs=medir(a.map((t,i)=>i).filter(i=>a[i].puestos[0]==='F'))
 const nula=[]
 function elegir(j,ix){
  if(ix.length===f){nula.push(medir(ix));return}
  for(let i=j;i<a.length;i++)elegir(i+1,ix.concat(i))
 }
 elegir(0,[])
 const cola=nula.filter(t=>t>=obs).length
 return {n:a.length,f,perfiles:tabla(a,t=>(t.puestos[0]==='F'?'F':'mano')+t.puestos[1]),
  variacion_total:obs/(2*f*(a.length-f)),posibles:nula.length,cola,fraccion:cola/nula.length}
}
assert.equal(m.size,64)
assert.equal(aristas.length,64*63/2)
assert.equal(I.length,9)
const trios={todos:perfiles(I),sin490:perfiles(I.filter(t=>!t.texto.includes('490')))}
console.log(JSON.stringify({piezas,familias,alineacion,trios},null,1))

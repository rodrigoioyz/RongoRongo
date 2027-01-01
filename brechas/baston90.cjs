'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1074–B1076. Análisis exploratorio por grupos completos, sin reconstruir lagunas.
// Un punto conserva la pertenencia al mismo grupo, no la orientación de un trazo.
const co=[],alternancias=[],cuadros=[],conteos=[],siguientes=[],contextos=[]
const g=t=>t.a.join('.'),nn=t=>t.a.map(num).join('.')
const plano=(L,i,n)=>L.slice(i,i+n).map(t=>t.raw).join(' ')
for(const c of ed){
 const series=datos[c],indice=new Map(),gaps=[]
 for(const L of series)for(const [i,t] of L.entries()){
  if(t.a.includes('1')&&t.a.includes('5'))co.push({c,ref:t.ref,grupo:t.raw,antes:L[i-1]?.raw??'-',despues:L[i+1]?.raw??'-'})
  if(g(t)==='430.76'&&L[i+1]&&L[i+1].a.some(z=>['1','5'].includes(num(z))))
   contextos.push({c,ref:t.ref,marca:L[i+1].ref,entorno:plano(L,i,5)})
  if(g(t)==='90'&&t.id[0]==='I'&&L[i+1])
   siguientes.push({c,ref:t.ref,antes:plano(L,Math.max(0,i-3),Math.min(i,3))||'-',despues:L[i+1].raw,con76:+L[i+1].a.includes('76')})
  for(let n=2;n<=4&&i+n<=L.length;n++){
   const v=L.slice(i,i+n).map(g).join(' ')
   if(!indice.has(v))indice.set(v,[])
   indice.get(v).push({ref:t.ref,raw:plano(L,i,n)})
  }
 }
 const refs=v=>(indice.get(v)??[]).map(t=>t.ref).join(' | ')||'-'
 // P y Q constan de uno o dos grupos. Se descarta la ambigüedad junto a otro 076.
 for(const [iz,de] of [[1,1],[2,1],[1,2],[2,2]]){
  const registros=[]
  for(const L of series)for(let i=iz;i+de<L.length;i++){
   if(g(L[i])!=='76'||g(L[i-1])==='76'||g(L[i+1])==='76')continue
   const a=L.slice(i-iz,i).map(g).join(' '),b=L.slice(i+1,i+1+de).map(g).join(' ')
   registros.push({a,b,ref:L[i-iz].ref,marca:L[i].ref})
  }
  let pares=0
  for(const [v,w] of agrupar(registros,t=>t.a+' '+t.b)){
   if(!indice.has(v))continue
   pares++
   alternancias.push({c,iz,de,anterior:w[0].a,posterior:w[0].b,sin76:refs(v),con76:unir(w,t=>t.ref),pos76:unir(w,t=>t.marca)})
  }
  conteos.push({c,prueba:'076',iz,de,casos:registros.length,distintos:agrupar(registros,t=>t.a+' '+t.b).size,conAlternancia:pares})
 }
 // Se parte de X.D Y D Z y se buscan las otras tres secuencias exactas.
 // X,D,Z son grupos simples diferentes. Y es un grupo, simple o complejo,
 // diferente como grupo de X,D,Z. No se prohíbe que contenga X,D o Z.
 for(const [v,s] of indice){
  const w=v.split(' ')
  if(w.length!==4)continue
  const [xd,y,d,z]=w,[x,j,...resto]=xd.split('.')
  if(j!==d||resto.length||z.includes('.')||new Set([x,y,d,z]).size!==4)continue
  const q=[x+' '+z,x+' '+d+' '+z,xd+' '+y+' '+z,v]
  const n=q.filter(k=>indice.has(k)).length
  cuadros.push({c,x,d,y,z,n,xz:refs(q[0]),xdz:refs(q[1]),xd_yz:refs(q[2]),xd_ydz:refs(q[3])})
  gaps.push({v,n,casos:s.length})
 }
 conteos.push({c,prueba:'cuatro',iz:'-',de:'-',casos:gaps.reduce((a,t)=>a+t.casos,0),distintos:gaps.length,conAlternancia:gaps.filter(t=>t.n===4).length})
}
tabla('juntos90',co)
tabla('baston90',contextos)
tabla('intercalado90',alternancias)
tabla('cuatro90',cuadros)
tabla('recuento90',conteos)
tabla('siguiente90',siguientes)

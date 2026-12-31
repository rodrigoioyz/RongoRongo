'use strict'
// B907. Controles por frase oral. Resolver la competencia antes de separar por palabra anterior.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {glosa}=require('./tupu.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const {opciones}=require('./eleccionPoste.cjs')
const Z=[],R=[],I=[]
for(const c of ed){
 const lineas=datos(c)
 for(const {id,y,g} of lineas){
  const W=y.flatMap((w,j)=>palabras(w).includes('toga')?[j+1]:[])
  if(!W.length)continue
  const L=g.filter(t=>c==='RRC'?t.raw==='4.6':t.n===2&&t.x===4&&t.xs[1]===64)
  for(const j of W){
   const w=y[j-1],s=glosa(w)
   const anterior=palabras(w)[palabras(w).indexOf('toga')-1]||'-'
   const cerca=y.slice(Math.max(0,j-2),j+1).flatMap(palabras)
   if(c==='T')I.push({id,W:j,voz:s,anterior,estructura:cerca.filter(x=>['hare','hahaga','oka','pou'].includes(x)).join(' ')||'-',
     tiempo:cerca.filter(x=>['hora','marama','uri'].includes(x)).join(' ')||'-'})
   if(s==='ka tuu i te toga'){
    Z.push({c,id,W:j,s,entorno:g.filter(t=>Math.abs(t.W-j)<=1).map(t=>t.ref+'='+t.raw).join(' ')})
   }
  }
  for(const r of [0,1,2]){
   const sol=opciones(L.map(t=>t.W),W,r)
   for(const j of W){
    const a=palabras(y[j-1]),ante=a[a.indexOf('toga')-1]||'-'
    const parejas=sol.map(o=>o.find(v=>v[1]===j)).map(v=>v?L[v[0]].ref:'-')
    R.push({c,id,W:j,voz:glosa(y[j-1]),ante,r,parejas:[...new Set(parejas)].join(' '),
     todas:+!parejas.includes('-'),alguna:+parejas.some(x=>x!=='-')})
   }
  }
 }
}
const tab=[]
for(const c of ed)for(const r of [0,1,2])for(const zona of ['total','B','BsinBv10','fueraB'])for(const p of ['to','te','resto']){
 const L=R.filter(q=>q.c===c&&q.r===r&&(zona==='total'||(zona==='fueraB'?q.id[0]!=='B':q.id[0]==='B'&&(zona==='B'||q.id!=='Bv10')))&&(p==='resto'?!['to','te'].includes(q.ante):q.ante===p))
 tab.push({c,r,zona,p,n:L.length,casosSeguros:L.filter(q=>q.todas).length,casosPosibles:L.filter(q=>q.alguna).length})
}
assert(I.length===40&&Z.length===8)
tabla('casosToga',R)
tabla('entornoToga',I)
tabla('patronToga',tab)
tabla('mismoToga',Z)
// Otros pares to X en B, con los mismos márgenes y el mismo requisito de no reutilizar G.
const controles=[]
for(const c of ['T','RRC']){
 const lineas=datos(c).filter(t=>t.id.startsWith('B'))
 const tras=w=>palabras(w).flatMap((x,i,a)=>x==='to'&&a[i+1]?[a[i+1]]:[])
 const vocab=new Set(lineas.flatMap(t=>t.y.flatMap(tras)))
 for(const x of vocab){
  let n=0,parejas=0,filas=0
  for(const {y,g} of lineas){
   const W=y.flatMap((w,j)=>tras(w).includes(x)?[j+1]:[])
   if(!W.length)continue
   const L=g.filter(t=>c==='RRC'?t.raw==='4.6':t.n===2&&t.x===4&&t.xs[1]===64)
   n+=W.length;filas++
   parejas+=opciones(L.map(t=>t.W),W,1)[0].length
  }
  if(n>=3)controles.push({c,x,n,filas,parejas})
 }
}
tabla('otrosTo',controles)

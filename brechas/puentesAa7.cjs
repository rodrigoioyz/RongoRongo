+'use strict'
// B878–B879. Buscar intervalos por anclas, conservando el orden de la voz.
// Para Ev se invierten solo los grupos, como en B867.
const {tabla,assert}=require('./base.cjs')
const {filas,glosa,S}=require('./tupu.cjs')
const {ed,ok}=require('./tercera003.cjs')
const {orden}=require('./numeroLocal.cjs')
const {nombre}=require('./voz062.cjs')
const tiras=[],ritmos=[],lineas=[],tres=[],otras=[],series=[]
const M=w=>w.some(x=>[47,211].includes(x))
function ritmo(a,f){
 const l=[]
 for(let i=0;i+8<a.length;i++)if(a.slice(i,i+9).every((t,j)=>!!f(t)===(j%2===0)))l.push(i)
 return l
}
for(const {id,y} of filas){
 for(const i of ritmo(y,w=>w.includes(111)||w.includes(646)))ritmos.push({c:'M22',id,inicio:i+1,clase:'vai',contexto:y.slice(i,i+11).map(glosa).join(' | ')})
 for(let i=0;i+2<y.length;i++)if(y[i].includes(95)&&y[i+1].includes(6)&&M(y[i+2]))
  tres.push({c:'M22',id,inicio:i+1,primero:glosa(y[i]),medio:glosa(y[i+1]),fin:glosa(y[i+2])})
}
for(const c of ed){
 const ids=new Map(filas.map(t=>[nombre(t.id,c),t.id]))
 for(const [key,A] of S[c]){
  const id=ids.get(key)||key
  const g=ids.has(key)?orden(id,c):A.filter(t=>t.k===1)
  const unido=(a,i,n)=>a.slice(i,i+n).every((t,j)=>!j||Math.abs(a[i+j-1].g-t.g)===1&&t.corte===a[i].corte)
  const L=ids.has(key)?g.flatMap(t=>t.xs.map((x,k)=>({...t,x,k:k+1}))):A
  for(const i of ritmo(L,t=>t.x===70)){
   if(!L.slice(i,i+9).every(t=>ok(t.x)&&t.corte===L[i].corte))continue
   ritmos.push({c,id,inicio:L[i].g,clase:'070',contexto:L.slice(i,i+11).map(t=>t.x).join(' ')})
   if(id==='Ab6'){
    const y=filas.find(t=>t.id===id).y
    for(let j=0;j<13;j++){
     const t=L[i+j]
     tiras.push({c,G:t.g,raw:t.raw,k:t.k,x:t.x,W:j+72,voz:glosa(y[j+71])})
    }
   }
  }
  // ¿Hay una serie independiente 002 002 X – 005 – 002 002 X 003 – 002 002 X?
  for(let i=0;i+10<L.length;i++){
   const p=L.slice(i,i+11),X=p[2].x
   if(!ok(X)||!p.every(t=>t.corte===p[0].corte))continue
   if(p.map(t=>t.x).join('/')!==[2,2,X,5,2,2,X,3,2,2,X].join('/'))continue
   series.push({c,id,G:p[0].g,fin:p[10].g,X,grupos:p.filter(t=>t.k===1).map(t=>t.raw).join(' ')})
   if(id==='Ab6')for(const [j,t] of p.entries())
    lineas.push({c,G:t.g,raw:t.raw,k:t.k,x:t.x,W:j+86,voz:glosa(filas.find(t=>t.id===id).y[j+85])})
  }
  for(let i=0;i+2<g.length;i++){
   const [a,b,d]=g.slice(i,i+3)
   if(!unido(g,i,3)||b.x!==1||b.n!==1||![2,20].includes(d.x)||!ok(a.x))continue
   const f={c,id,inicio:a.g,primero:a.raw,medio:b.raw,fin:d.raw}
   if(a.x===4&&a.n===1)tres.push(f)
   if(ids.has(key))otras.push(f)
  }
 }
}
assert(tiras.length===52&&lineas.length===44,'pasajes de Ab6')
tabla('alternanciasVai',ritmos)
tabla('ventanaVai',tiras)
tabla('seriesAb6',series)
tabla('segundaAb6',lineas)
tabla('tresCierres',tres)
tabla('otrosCierres',otras)

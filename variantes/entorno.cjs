'use strict'
const {lineas,unicos,agrupar,tsv}=require('./literal.cjs')
const {preparar,auc,prom,red}=require('../segmentacion/modelo.cjs')
const letras=['022f','001t','063y','306s','380y','700x']
const sitios=[]
for(const {seq} of lineas){
 for(let i=0;i<seq.length;i++){
  const t=seq[i]
  if(!t)continue
  const f=letras.find(f=>f===t.forma||t.forma===f.slice(0,3))
  if(!f)continue
  const a=seq[i-t.k],b=seq[i+t.tam-t.k+1]
  if(!a||!b||[a,b].some(v=>v.num===128))continue
  sitios.push({...t,f,l:a.num,r:b.num,y:+(t.forma===f),aprende:+'ABCDE'.includes(t.o)})
 }
}
function analizar(f,filtro=()=>true){
 const lista=sitios.filter(t=>t.f===f&&filtro(t))
 const a=lista.filter(t=>t.aprende),b=lista.filter(t=>!t.aprende)
 const nt=a.length,pt=a.filter(t=>t.y).length
 const salida={forma:f,entrena:nt,con:pt,externos:b.length,positivos:b.filter(t=>t.y).length}
 if(!pt||nt===pt||!b.length)return {...salida,motivo:'falta contraste o muestra'}
 // Preparar dos bloques. Solo el resultado del bloque externo se usa y
 // las etiquetas del bloque externo se sustituyen por valores ficticios
 // para que no aporten información al entrenamiento. Suprimirlos al evaluar.
 const datos=[a.map(({l,r,y})=>({l,r,y})),b.map(({l,r},j)=>({l,r,y:j%2}))]
 if(b.length<2)return {...salida,motivo:'menos de dos externos'}
 const pred=preparar(datos).estimar()[1]
 const rows=b.map((t,j)=>({...t,s:pred[j].s}))
 const piezas=[...agrupar(rows,t=>t.o)].map(([o,rr])=>({o,familia:rr[0].familia,n:rr.length,p:rr.filter(t=>t.y).length,v:red(auc(rr)),rr}))
 const grupos=[...agrupar(piezas.filter(t=>t.v!==null),t=>t.familia).values()]
 const por=piezas.map(({rr,...q})=>q)
 if(!grupos.length)return {...salida,por,motivo:'sin contraste por pieza',rows}
 let seed=641
 function azar(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
 function calcular(perm){
  return prom(grupos.map(g=>prom(g.map(({rr})=>{
   if(!perm)return auc(rr)
   const y=rr.map(t=>t.y)
   for(let j=y.length-1;j>0;j--){
    const h=Math.floor(azar()*(j+1)),p=y[j];y[j]=y[h];y[h]=p
   }
   return auc(rr.map((t,i)=>({s:t.s,y:y[i]})))
  }))))
 }
 const real=calcular(false)
 let ge=0
 for(let i=0;i<4999;i++)if(calcular(true)>=real-1e-12)ge++
 return {...salida,por,familias:grupos.length,auc:red(real),ge,cola:(1+ge)/5000,rows}
}
const quitar=({rows,...r})=>r
const principal=letras.map(f=>analizar(f))
const resultados={principal:principal.map(quitar),simples:letras.map(f=>quitar(analizar(f,t=>t.tam===1))),
 sinCopias:letras.map(f=>quitar(analizar(f,t=>!['HPQ','GK'].includes(t.familia))))}
console.log(process.argv.includes('--tabla')?tsv(['f','ref','forma','familia','tam','l','r','s','y'],principal.flatMap(t=>t.rows||[])):JSON.stringify(resultados,null,2))

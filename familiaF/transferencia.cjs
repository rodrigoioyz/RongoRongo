'use strict'
const {assert,agrupar,primaria,conteos,tsv}=require('./base.cjs')
const media=a=>a.reduce((x,y)=>x+y,0)/a.length
const red=x=>+x.toFixed(10)
function azar(x){
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}
}
function barajar(y,grupos,rng){
 for(const a of grupos)for(let j=a.length-1;j>0;j--){
  const k=Math.floor(rng()*(j+1)),p=a[j],q=a[k]
  const v=y[p];y[p]=y[q];y[q]=v
 }
}
function macro(filas){
 const nivel=(a,key,fn)=>media([...agrupar(a,key).values()].map(fn))
 const base=[...agrupar(filas,t=>t.base)].map(([base,a])=>({
  base,estratos:a.length,familias:agrupar(a,t=>t.familia).size,
  valor:nivel(a,t=>t.familia,b=>nivel(b,t=>t.o,c=>media(c.map(t=>t.valor))))
 }))
 return {valor:media(base.map(t=>t.valor)),base}
}
function prueba(grupos,lados=['l','r'],B=0){
 const datos=grupos.flat(),indices=datos.map((t,i)=>i)
 const y=datos.map(t=>t.y),filas=grupos.map(g=>{
  const {base,familia,o,clave}=g[0],nf=g.filter(t=>t.y).length
  return {base,familia,o,clave,n:g.length,nf,valor:0}
 })
 const partes=[...agrupar(indices,i=>datos[i].clave).values()]
 const pos=[],neg=[]
 for(const [j,a] of partes.entries()){
  const t=filas[j]
  for(const i of a){
   assert.equal(datos[i].clave,t.clave)
   pos[i]=1/t.nf;neg[i]=-1/(t.n-t.nf)
  }
 }
 const externos=(t,v)=>t.base!==v.base&&t.familia!==v.familia
 const ajuste=datos.map(t=>{
  const n=filas.filter(v=>externos(t,v)).length,p=[]
  assert(n>0)
  for(const i of indices){
   const v=datos[i]
   if(!externos(t,v))continue
   for(const k of lados)if(t[k]===v[k])p.push(i)
  }
  return {n,p}
 })
 const s=new Float64Array(y.length)
 function evaluar(){
  for(let j=0;j<s.length;j++){
   const {p,n}=ajuste[j];let suma=0
   for(const i of p)suma+=y[i]?pos[i]:neg[i]
   s[j]=red(suma/n)
  }
  for(const [j,a] of partes.entries()){
   let puntos=0
   for(const i of a)if(y[i])for(const k of a)if(!y[k])
    puntos+=s[i]>s[k]?1:s[i]===s[k]?0.5:0
   const t=filas[j]
   t.valor=puntos/(t.nf*(t.n-t.nf))
  }
  return macro(filas)
 }
 const obs=evaluar()
 const resumen={...conteos(datos),estratos:grupos.length,sin_vecino_compartido:ajuste.filter(t=>!t.p.length).length,
   auc:red(obs.valor)}
 if(!B)return resumen
 const pred=datos.map((t,i)=>({ref:t.ref,forma:t.forma,estrato:t.clave,familia:t.familia,
  anterior:t.l,siguiente:t.r,entrenamiento:ajuste[i].n,coincidencias:ajuste[i].p.length,puntuacion:s[i]}))
 const copia=filas.map(t=>({...t,valor:red(t.valor)}))
 const rng=azar(652),nula=[]
 for(let i=0;i<B;i++){barajar(y,partes,rng);nula.push(red(evaluar().valor))}
 nula.sort((a,b)=>a-b)
 const cola=fn=>(1+nula.filter(fn).length)/(B+1)
 const perm={B,semilla:652,centro:red(media(nula)),q025:nula[Math.floor(B*.025)],q975:nula[Math.floor(B*.975)],
  p_superior:cola(x=>x>=resumen.auc),p_inferior_descriptiva:cola(x=>x<=resumen.auc)}
 return {resumen,perm,porBase:obs.base.map(t=>({...t,valor:red(t.valor)})),estratos:copia,pred}
}
if(require.main===module){
 const {pred,...principal}=prueba(primaria,['l','r'],process.argv.includes('--tabla')?1:4999)
 if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(pred[0]),pred))
 else{
  const parte=f=>prueba(primaria.filter(g=>f(g[0],g)))
  const controles={simples:parte(t=>t.simple),sin_copias:parte(t=>!['HPQ','GK'].includes(t.familia)),
    sin_022:parte(t=>t.base!=='022'),dos_por_clase:parte((t,g)=>g.filter(t=>t.y).length>=2&&g.filter(t=>!t.y).length>=2),
    izquierda:prueba(primaria,['l']),derecha:prueba(primaria,['r'])}
  console.log(JSON.stringify({...principal,controles},null,1))
 }
}
module.exports={media,red,azar,barajar,macro,prueba}

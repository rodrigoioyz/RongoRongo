'use strict'
const {lista,comparar,tramos,agrupar,conteos}=require('./base.cjs')
const {macro,red,azar,barajar,media}=require('./transferencia.cjs')
const dos=t=>+(t.i>0&&t.i+1<tramos[t.j].length)
const ix=new Map(lista.map((t,i)=>[t.ref,i]))
const ady=lista.map(t=>[-1,1].map(k=>tramos[t.j][t.i+k]).filter(Boolean))
const vecinos=ady.map((a,i)=>a.filter(v=>v.objetivo&&v.base!==lista[i].base).map(t=>ix.get(t.ref)))
const dup=ady.map((a,i)=>+a.some(v=>v.base===lista[i].base))
function test(nombre,B=4999){
 const union=nombre==='compuesto',rng=azar(653)
 const clave=t=>union?t.unidad:t.clave+'/'+dos(t)
 const grupos=comparar(lista.filter(t=>union||dos(t)),clave)
 const partes=[...agrupar(lista,clave).values()].map(a=>a.map(t=>ix.get(t.ref)))
 const y=lista.map(t=>t.y)
 const filas=grupos.map(a=>{
  const {base,familia,o}=a[0]
  return {base,familia,o,clave:clave(a[0]),n:a.length,nf:a.filter(t=>t.y).length,indices:a.map(t=>ix.get(t.ref))}
 })
 function evaluar(){
  for(const t of filas){
   t.marcada=0;t.lisa=0
   for(const i of t.indices){
    const z=union?1-lista[i].simple:nombre==='duplicacion'?dup[i]:+vecinos[i].some(j=>y[j])
    if(y[i])t.marcada+=z
    else t.lisa+=z
   }
   t.valor=t.marcada/t.nf-t.lisa/(t.n-t.nf)
  }
  return macro(filas)
 }
 const obs=evaluar(),dif=red(obs.valor)
 const cuenta=k=>filas.reduce((s,t)=>s+t[k],0)
 const resumen={nombre,...conteos(grupos.flat()),estratos:grupos.length,positivos_f:cuenta('marcada'),positivos_lisa:cuenta('lisa'),
   diferencia:dif,bases_positivas:obs.base.filter(t=>t.valor>1e-10).length,bases_negativas:obs.base.filter(t=>t.valor< -1e-10).length}
 const copia=filas.map(({indices,...v})=>({...v,valor:red(v.valor)}))
 const nula=[]
 for(let j=0;j<B;j++){
  barajar(y,partes,rng)
  nula.push(red(evaluar().valor))
 }
 nula.sort((a,b)=>a-b)
 const p=Math.min(1,2*(1+Math.min(nula.filter(x=>x>=dif).length,nula.filter(x=>x<=dif).length))/(B+1))
 return {resumen:{...resumen,p,B,semilla:653,media_nula:red(media(nula)),q025:nula[Math.floor(.025*B)],q975:nula[Math.floor(.975*B)]},
  porBase:obs.base.map(t=>({...t,valor:red(t.valor)})),filas:copia}
}
function holm(res){
 let piso=0
 for(const [i,r] of res.slice().sort((a,b)=>a.p-b.p).entries()){
  piso=Math.min(1,Math.max(piso,r.p*(res.length-i)))
  r.holm=red(piso)
 }
}
if(require.main===module){
 const pruebas=['compuesto','duplicacion','contacto'].map(n=>test(n))
 holm(pruebas.map(t=>t.resumen))
 console.log(JSON.stringify(pruebas,null,1))
}
module.exports={ix,dos,dup,vecinos,test,holm}

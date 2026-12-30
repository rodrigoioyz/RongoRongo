'use strict'
const {centros,tsv,assert,tramos,a,tabla,mostrar,agrupar}=require('./alinear.cjs')
const {D1,D2}=require('../segmentacion/matrices.cjs')
const {campos}=require('../variantes/literal.cjs')
const matriz=m=>m.map(([id,g])=>g.flatMap((x,i)=>x.map((n,j)=>({id,g:i+1,k:j+1,num:Math.abs(n),ref:id+'#'+(i+1)+'.'+(j+1)}))))
function buscar(fuente){
 const limite=[],candidatos=[],uniones=[],bloques=[]
 for(const g of fuente)for(const [i,t] of g.entries()){
  const v=k=>g[i+k]?.num
  if(t.num===300&&v(1)===71)bloques.push({ref:t.ref,unidos:+(t.g===g[i+1].g),previo:v(-1),posterior:v(2)})
  if(t.num===27&&v(1)===76&&g[i+1].g===t.g)uniones.push(t.ref)
  if(t.num!==76||v(1)!==11)continue
  for(const n of [1,2,3]){
   if(v(n+2)!==27)continue
   const hueco=g.slice(i+2,i+n+2)
   if(hueco.some(t=>[0,128,999].includes(t.num)))continue
   const q={ref:t.ref,anterior:v(-1),hueco:hueco.map(t=>t.num),fin:g[i+n+2].ref,ultimo:v(n+3),posterior:v(n+4),
     limites:g.slice(i,i+n+3).map((u,j)=>g[i+j+1]?.g===u.g?'.':'-').join('')}
   candidatos.push(q)
   if(q.ultimo===76)limite.push(q)
  }
 }
 return {candidatos,completos:limite.length,uniones,bloques}
}
const marcos={T:buscar(tramos),D1:buscar(matriz(D1)),D2:buscar(matriz(D2))}
const porLoc=new Map(campos.map(t=>[t.loc,t]))
const lugar=(t,n)=>porLoc.get(t.id+'#'+(t.g+n))
const filas=centros.filter(v=>v.t.o==='I').map(({t,u,clase})=>{
 const sec=tramos[t.j],iz=a(t,-t.k),next=lugar(t,1),prev=lugar(t,-1)
 const ant=sec.slice(0,t.i).findLast(x=>x.num===76),sig=sec.slice(t.i+1).find(x=>x.num===76)
 const mismo=sec.filter(x=>x.g===t.g).some(x=>x.num===76)
 const completo=!!(ant&&sig)
 return {ref:t.ref,clase,grupo:t.raw,contiene076:+mismo,
  tras076:iz?+(iz.num===76):prev?.marca&&prev.motivo==='barra'?0:null,
  antes_barra:next?+next.marca:null,anterior:prev?.txt,siguiente:next?.txt,
  anterior076:ant?.ref,siguiente076:sig?.ref,entre:completo?mostrar(sec.slice(ant.i+1,sig.i)):'',
  grupos_entre:completo?sig.g-ant.g-1:null,puesto:completo&&t.g<sig.g&&t.g>ant.g?t.g-ant.g:null,
  grupo_derecho:sig?+!!(sig.g===t.g):null,dist_izq:ant?t.i-ant.i:null,dist_der:sig?sig.i-u.i:null}
})
const sum=(a,k)=>[a.filter(t=>t[k]===1).length,a.filter(t=>t[k]!=null).length]
const grupos=[...agrupar(filas,t=>'SD'.includes(t.clase)?'mano':t.clase)].map(([tipo,g])=>({
 tipo,n:g.length,con076:sum(g,'contiene076'),tras:sum(g,'tras076'),antes_barra:sum(g,'antes_barra'),
 intervalos:g.filter(t=>t.entre).length,puestos:tabla(g.filter(t=>t.entre),t=>t.puesto||'en extremo')}))
assert.equal(filas.length,16)
const salida={marcos,grupos,filas}
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(filas[0]),filas))
else console.log(JSON.stringify(salida,null,1))

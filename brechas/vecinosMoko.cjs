'use strict'
// B916. Comparar la secuencia completa sin puntuar el grupo que se busca.
const {tabla,assert}=require('./base.cjs')
const {S}=require('./tupu.cjs')
const {ok}=require('./tercera003.cjs')
const {a}=require('./calcosMoko.cjs')
const rrc=id=>id.replace(/^([CEGHLPQRS])([ab])/,(_,x,y)=>x+(y==='a'?'r':'v'))
const grupos=L=>{
 const g=[]
 for(const t of L){
  if(!t.k)continue
  if(t.k===1)g.push({...t,xs:[]})
  if(ok(t.x))g.at(-1).xs.push(t.x)
 }
 return g
}
const sim=(x,y)=>!x.xs.length||!y.xs.length?0:x.xs.join('.')===y.xs.join('.')?4:x.xs.some(n=>y.xs.includes(n))?2:0
function extremos(u,v,coste){
 let r=Array.from({length:v.length+1},(_,j)=>-coste*j)
 for(const [i,t] of u.entries()){
  const z=[-coste*(i+1)]
  for(const [j,s] of v.entries())z.push(Math.max(r[j]+sim(t,s),r[j+1]-coste,z[j]-coste))
  r=z
 }
 return r
}
function mejores(A,B,i,coste){
 const iz=extremos(A.slice(0,i),B,coste),de=extremos(A.slice(i+1).reverse(),B.slice().reverse(),coste)
 const F=B.map((t,j)=>iz[j]+de[B.length-1-j])
 const max=Math.max(...F)
 const omitir=Math.max(...iz.map((v,j)=>v-coste+de[B.length-j]))
 return {refs:B.filter((t,j)=>F[j]===max).map(t=>t.ref),margen:max-omitir}
}
const casos=[]
for(const [id,L] of S.D2){
 if(!L.some(t=>[214,760].includes(t.x)))continue
 const A=grupos(L),B=grupos(S.RRC.get(rrc(id)))
 for(const [i,t] of A.entries())for(const x of [214,760])if(t.xs.includes(x)){
  const p=mejores(A,B,i,2),q=mejores(A,B,i,1)
  const ref=p.refs.length===1&&p.refs[0]===q.refs[0]&&q.refs.length===1&&Math.min(p.margen,q.margen)>0?p.refs[0]:'-'
  const z=a.find(v=>v.ref===ref)
  casos.push({id,G:t.g,d2:t.raw,x,coste2:p.refs.join(' '),margen2:p.margen,coste1:q.refs.join(' '),margen1:q.margen,
   ref,rrc:B.find(v=>v.ref===ref)?.raw||'-',piernas:z?.piernas||'-',otra:z?.piernas2||'-',brazos:z?.brazos||'-',cabeza:z?.cabeza||'-'})
 }
}
module.exports={casos,grupos,rrc,mejores}
if(require.main===module){
 assert(casos.length===47)
 const R=[]
 for(const x of [214,760])for(const zona of ['total','sinC','sinHPQ','sinCI']){
  const L=casos.filter(t=>t.x===x&&(zona==='total'||!zona.slice(3).includes(t.id[0])))
  const clase=k=>L.filter(t=>t.piernas===k).length
  R.push({x,zona,n:L.length,unicos:L.filter(t=>t.ref!=='-').length,J:clase('J'),X:clase('X'),U:clase('U'),sinFicha:clase('-')})
 }
 tabla('vecinosMoko',casos)
 tabla('controlVecinosMoko',R)
}

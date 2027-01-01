'use strict'
// B943. Partir dentro de W. Los límites se generan antes de identificar las palabras de interés.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const rel=new Set('ki ma i ko o mo a no'.split(' ')),det=new Set('te to tona toona'.split(' '))
const totales=[],tramos=[]
function contar(id,c,left,right,lo,hi,foco,D,S,modo,maxW){
 const {y}=datos(c).find(t=>t.id===id),V=[],B=[]
 for(let j=lo+1;j<hi;j++){
  const w=y[j-1].map(q=>glosa([q])||'['+q+']')
  for(let k=0;k<w.length;k++){
   const permitida=k===0||modo==='todo'||(modo==='funcion'&&(rel.has(w[k])||det.has(w[k])&&!rel.has(w[k-1])))
   if(permitida)B.push(V.length)
   V.push({W:j,k,s:w[k]})
  }
 }
 B.push(V.length)
 const base={id,c,left,right,lo,hi,foco,maxW,modo},K=V.findIndex(t=>t.W===foco)
 assert.deepEqual(V.slice(K,K+4).map(t=>t.s),['kua','oho','te','rima'])
 tramos.push({...base,cortes:B.slice(0,-1).map((a,i)=>V.slice(a,B[i+1]).map(t=>t.s).join(' ')).join(' / ')})
 // Ponderación uniforme entre repartos con el mismo número de cortes interiores.
 // Cada G recibe al menos una unidad y toca a lo sumo maxW segmentos contiguos.
 const test={
  todos:()=>true,
  corteLocal:(g,l,h)=>!(l<K+2&&h>K+2),
  soloPredicado:(g,l,h)=>g!==D||(l===K&&h===K+2),
  verboD:(g,l,h)=>!(l<=K+1&&K+1<h)||g===D,
  verboS:(g,l,h)=>!(l<=K+1&&K+1<h)||g===S,
  dosRoles:(g,l,h)=>(!(l<K+2&&h>K)||g===D)&&(!(l<K+4&&h>K+2)||g===S),
  mismaS:(g,l,h)=>!(l<K+4&&h>K)||g===S,
  cierre:(g,l,h)=>!(l<K+(id==='Bv8'?7:4)&&h>K+2)||g===S
 }
 test.dosConCierre=(g,l,h)=>test.dosRoles(g,l,h)&&test.cierre(g,l,h)
 const out=[]
 for(const [campo,ok]of Object.entries(test)){
  let prev=new Map([[0,[1]]])
  for(let g=left+1;g<right;g++){
   const next=new Map()
   for(const [l,a]of prev)for(const h of B){
    if(h<=l||V[h-1].W-V[l].W>=maxW||!ok(g,l,h))continue
    const extra=+(h<V.length&&V[h-1].W===V[h].W)
    const b=next.get(h)||[]
    a.forEach((v,i)=>{b[i+extra]=(b[i+extra]||0)+v;assert(Number.isSafeInteger(b[i+extra]))})
    next.set(h,b)
   }
   prev=next
  }
  const A=prev.get(V.length)||[]
  if(campo==='todos')A.forEach((n,cortes)=>out.push({...base,cortes,n}))
  else for(const z of out)z[campo]=A[z.cortes]||0
 }
 for(const z of out){
  if(!z.cortes)assert(!z.dosRoles)
  assert(z.verboD+z.verboS<=z.n&&z.dosConCierre<=z.dosRoles)
  totales.push(z)
 }
}
for(const modo of ['funcion','todo'])for(const maxW of [2,3]){
 contar('Aa7','RRC',75,80,92,98,97,78,79,modo,maxW)
 contar('Aa7','T',76,82,92,98,97,80,81,modo,maxW)
 contar('Bv8','RRC',16,26,25,41,35,21,22,modo,maxW)
 contar('Bv8','RRC',15,26,25,41,35,21,22,modo,maxW)
}
tabla('cortesInterior',totales)
tabla('partesInterior',tramos)

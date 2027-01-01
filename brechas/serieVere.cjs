'use strict'
// B985. ¿Se repite la misma mano con tres bases en el orden en que se repite una voz?
const {S,glosa,filas}=require('./tupu.cjs'),{ed,ok}=require('./tercera003.cjs'),{datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const R=[],O=[],K=[],V=[],W=[]
const {repartir}=require('./huaga226.cjs'),H=[]
for(const {id,y}of filas){
 const w=y.map(glosa)
 for(let j=0;j<w.length-2;j++){
  const s=w.slice(j,j+3)
  const rep=re=>s.every(v=>re.test(v))
  if(rep(/\bvere(ga)?\b/)||rep(/\bki te\b/))O.push({id,W:j+1,vere:+rep(/\bvere(ga)?\b/),kiTe:+rep(/\bki te\b/),voz:s.join(' / ')})
 }
 if(id==='Bv4')for(const [i,t]of w.entries())if(i<10||i>=29&&i<38)W.push({id,W:i+1,v:t})
}
for(const c of ed){
 const D=datos(c),Voz=new Map(D.flatMap(({id,g})=>g.map(t=>[t.ref,id])))
 for(const [id,a]of S[c]){
  const G=[]
  for(const t of a){
   if(!t.k){G.push(null);continue}
   if(t.k===1)G.push({ref:t.ref,raw:t.raw,x:[]})
   G.at(-1).x.push(t.x)
  }
  for(let i=0;i<G.length-2;i++)for(const k of [0,1]){
   const h=G.slice(i,i+3)
   if(!h.every(t=>t&&t.x.length===2&&t.x[k]===6&&ok(t.x[1-k])&&t.x[1-k]!==6))continue
   const b=h.map(t=>t.x[1-k])
   R.push({c,id,ref:h[0].ref,fin:h[2].ref,mano:k+1,bases:b.join(' '),distintas:new Set(b).size,raw:h.map(t=>t.raw).join(' '),voz:Voz.get(h[0].ref)||'-'})
  }
 }
 const {g}=D.find(t=>t.id==='Bv4')
 const A=g.filter(t=>t.xs.join('.')==='1.6'),p=A.find(t=>g[g.indexOf(t)+1]?.xs.join('.')==='9.6')
 assert(p)
 const i=g.indexOf(p)
 for(const [antes,despues,L,U]of [[1,3,30,34],[1,5,30,36],[1,7,30,38]])for(const min of [1,0]){
  const a=i-antes+1,b=i+despues+1
  let n=0,tres=0,cuatro=0
  repartir(a,L,b,U,min,2,v=>{
   n++
   if([0,1,2].every(k=>v[31+k]===i+1+k)){
    tres++
    if(U===34||v[34]===i+4)cuatro++
   }
  })
  H.push({c,iz:g[a-1].raw,de:g[b-1].raw,L,U,min,n,tres,cuatro})
 }
 for(const t of g.slice(i-1,i+8))V.push({c,ref:t.ref,raw:t.raw,W:t.W,mano:+t.xs.includes(6),objeto:+t.xs.includes(74)})
 const n=R.filter(t=>t.c===c)
 K.push({c,total:n.length,tresBases:n.filter(t=>t.distintas===3).length,conVoz:n.filter(t=>t.distintas===3&&t.voz!=='-').length,unaNueveCinco:n.filter(t=>t.bases==='1 9 5').length})
}
tabla('manosTres',R);tabla('saldoTres',K);tabla('vozTres',O);tabla('serieVere',V);tabla('vocesVere',W);tabla('limitesTres',H)

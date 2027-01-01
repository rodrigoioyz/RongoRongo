'use strict'
// B1006. Selección en dos tablillas y evaluación en la restante. Exploratoria.
const {tabla,assert}=require('./base.cjs'),{voz}=require('./rastroHoi.cjs')
const {casos,unicos}=require('./cruce256.cjs')
const A=[],B=[],C=[],abcd=['A','B','E']
const f=x=>+x.toFixed(6)
for(const tipo of ['dedos','solo256'])for(const q of ['q','lineal']){
 const z=casos.filter(t=>t.clase==='D'&&(tipo==='dedos'||t.raw==='256'))
 const docs=[...new Set(z.map(t=>t.id))].map(id=>({id,z:z.filter(t=>t.id===id),y:z.find(t=>t.id===id).y.map(w=>new Set(voz(w).split(' ')))}))
 const vocab=new Set(docs.flatMap(d=>d.y.flatMap(x=>[...x])))
 const R=[]
 for(const k of vocab){
  const o={tipo,q,k}
  for(const l of abcd){
   let n=0,ac=0,media=0,m=0
   for(const {id,z,y} of docs.filter(t=>t.id[0]===l)){
    const p=y.flatMap((w,i)=>w.has(k)?[i]:[])
    n+=z.length;m+=p.length
    if(!p.length)continue
    for(let j=0;j<y.length;j++){
     const W={C:p.map(i=>(i+j)%y.length+1).sort((a,b)=>a-b)}
     const a=unicos(z.map(t=>({id,W,[q]:t[q]})),'C',q,1)
     media+=a/y.length;if(!j)ac+=a
    }
   }
   o['N'+l]=n;o['W'+l]=m;o['ac'+l]=ac;o['media'+l]=f(media);o[l]=f(ac-media)
  }
  R.push(o)
 }
 const orden=(a,b)=>a.k<b.k?-1:a.k>b.k?1:0
 for(const l of abcd){
  const [x,y]=abcd.filter(v=>v!==l)
  for(const modo of ['suma','ambas']){
   const g=R.filter(t=>modo==='suma'||(t[x]>0&&t[y]>0)).map(t=>({...t,puntos:f(t[x]+t[y])})).sort((a,b)=>b.puntos-a.puntos||orden(a,b))
   const t=g[0]
   if(!t){B.push({tipo,q,modo,reserva:l,k:'-',puntos:'-',N:'-',W:'-',ac:'-',media:'-',exceso:'-'});continue}
   B.push({tipo,q,modo,reserva:l,k:t.k,puntos:t.puntos,N:t['N'+l],W:t['W'+l],ac:t['ac'+l],media:t['media'+l],exceso:t[l]})
  }
  const primero=R.slice().sort((a,b)=>b[l]-a[l]||orden(a,b))[0]
  C.push({tipo,q,zona:l,k:primero.k,ac:primero['ac'+l],N:primero['N'+l],exceso:primero[l]})
 }
 A.push(...R)
}
tabla('vocabulario256',A);tabla('transferir256',B);tabla('primeras256',C)

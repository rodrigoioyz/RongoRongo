'use strict'
// B836. Dos intervalos internos. No se busca una palabra para 062 al elegir los extremos.
const {tabla,assert}=require('./base.cjs')
const {series,ed}=require('./tercera003.cjs')
const {forma}=require('./separacion3.cjs')
const {nombre,D}=require('./voz062.cjs')
const inicios=(a,f)=>a.flatMap((x,i)=>f(x,a[i+1])?[i]:[])
const duplas=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]))
const lista=a=>a.map(i=>i+1).join(',')||'-'
const pares=[],pos=[],extra=[]
for(const c of ed){
 const S=series(c)
 for(const {id,y} of D){
  const linea=nombre(id,c),a=S.get(linea)
  const f=a.map(t=>forma(c,t)),p=(t,u)=>t==='1'&&(u==='2'||(c==='RRC'&&u==='2b'))
  const g=inicios(f,p),w=inicios(y,(t,u)=>t.includes(6)&&u?.includes(47))
  const soluciones=[]
  for(const [j,k] of duplas(g))for(const [v,z] of duplas(w)){
   if(k-j!==z-v)continue
   soluciones.push([j,k,v,z].map(i=>i+1).join('/'))
   for(const [i,r] of [[j,v],[k,z]])for(let d=-1;d<=4;d++){
    const t=a[i+d]
    pos.push({c,id,inicio:i+1,delta:d,ref:t?.ref||'-',grupo:t?.raw||'-',forma:f[i+d]||'-',
     W:r+d+1,segmento:y[r+d]?.join('.')||'-'})
   }
  }
  pares.push({c,id,linea,iniciosG:lista(g),iniciosW:lista(w),n:soluciones.length,pares:soluciones.join('|')||'-'})
  // Control interno con tres componentes a la izquierda conservados.
  for(const [i,t] of f.entries()){
   if(t!=='62'||f[i+1]!=='3'||i<3)continue
   const prev=f.slice(i-3,i)
   if(prev.includes(null))continue
   for(const [j,u] of f.entries())if(u==='3'&&j>=3&&prev.every((v,k)=>v===f[j-3+k])){
    extra.push({c,id,izquierda:prev.join('.'),mas:a[i].ref,menos:a[j].ref,grupo1:a[i].raw,grupo2:a[j].raw})
   }
  }
 }
}
tabla('inicios062',pares)
tabla('posicion062',pos)
tabla('insercion062',extra)
console.log(pares.filter(x=>x.n),extra)

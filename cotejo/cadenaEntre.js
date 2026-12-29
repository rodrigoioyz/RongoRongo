'use strict'
const {M,T,O,capa,L,componentes}=require('./exacto522f')
const {salida,tabla}=require('./base')
const raw=Object.entries(T).map(([id,l])=>[id,l.replace(/\*$/,'').split('-').map(componentes)])
const CUATRO=[11,7,4,600],SEIS=[99,...CUATRO,522]
const valido=x=>x>0&&x!==999
const hpq=id=>/^[HPQ]/.test(id)
const original=id=>/^[HPQ][ra]7$/.test(id)
function plano(g){
 return g.flatMap((s,i)=>s.map((x,j)=>({x,G:i+1,K:j+1,n:s.length})))
}
function sitios(f,q,distancia=0){
 const l=[]
 for(let i=0;i<=f.length-q.length;i++){
  const b=f.slice(i,i+q.length)
  if(!b.every(t=>valido(t.x)))continue
  const cambios=b.flatMap(({x},k)=>q[k]===x?[]:[k+1])
  if(cambios.length===distancia)l.push({i,cambios})
 }
 return l
}
function buscar(m,q,d=0){
 return m.flatMap(([id,g])=>{
  const f=plano(g)
  return sitios(f,q,d).map(({i,cambios})=>{
   const b=f.slice(i,i+q.length),u=i+q.length
   return {id,G:b[0].G,K:b[0].K,cambios,serie:b.map(t=>t.x),sueltos:b.every(t=>t.n===1),
    iz:f.slice(Math.max(0,i-3),i),de:f.slice(u,u+3),trozo:g.slice(Math.max(0,b[0].G-3),b.at(-1).G+3)}
  })
 })
}
// Los cruces son pruebas de sensibilidad. La numeración consecutiva no prueba continuidad.
function cruces(m){
 const r=[]
 for(const [id,g] of m){
  const a=id.match(/^(.*?\D)0*(\d+)$/)
  if(!a)continue
  const sig=m.find(([s])=>s===a[1]+(+a[2]+1))
  if(!sig)continue
  const x=plano(g).slice(-3),y=plano(sig[1]).slice(0,3)
  for(const {i} of sitios(x.concat(y),CUATRO))r.push({id,otro:sig[0],G:x[i].G})
 }
 return r
}
const matrices=[raw,...M]
module.exports={M,T,O,capa,L,raw,matrices,plano,sitios,buscar,hpq,original,valido,CUATRO,SEIS}
if(require.main===module){
 const datos=matrices.map(m=>{
  const exactos=buscar(m,CUATRO),cercanos=buscar(m,CUATRO,1)
  const letras=m===raw?exactos.map(({id,G})=>[id,T[id].split('-').slice(G-3,G+6)]):[]
  return {lineas:m.length,exactos,cercanos,cruces:cruces(m),letras,
   resto:exactos.filter(t=>!original(t.id)).length,externos:exactos.filter(t=>!hpq(t.id)).length,
   seis:buscar(m,SEIS),inversos:buscar(m,CUATRO.slice().reverse())}
 })
 salida('cadenaEntre',{datos})
}

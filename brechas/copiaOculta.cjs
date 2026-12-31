'use strict'
// B881. Ocultar el número de copias antes de construir los predictores.
const {assert,tabla}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs')
const grupos=[],otros=[],res=[]
const limpiar=w=>glosa(w).trim().split(/\s+/).filter(Boolean)
const resto=(w,x)=>w.map((z,i)=>z===x&&i&&w[i-1]===z?'':z).filter(Boolean)
function atributos(a,i,g,W,prev){
 const inicial=+(i===0),tau=+(a[i+1]==='tau')
 const r={inicial,tau,inicial_tau:inicial*tau,pipiri:+prev.includes('pipiri')}
 for(const d of [2,3,4])r['par'+d]=+g.some(t=>t.raw==='2b.2b'&&Math.abs(t.W-W)<=d)
 return r
}
let cruces=0
for(const {id,y,g} of datos('RRC')){
 const linea=y.map(limpiar)
 for(const [j,w] of linea.entries()){
  const W=j+1,prev=linea[j-1]||[]
  if(prev.at(-1)==='ihe'&&['ihe','tau'].includes(w[0]))cruces++
  for(let i=1;i<w.length;i++)if(w[i]===w[i-1])otros.push({id,W,primera:i,forma:w[i],voz:w.join(' ')})
  const a=resto(w,'ihe'),indices=w.flatMap((z,i)=>z==='ihe'&&w[i-1]!==z?[i]:[])
  let u=0
  for(const [i,z] of a.entries())if(z==='ihe'){
   const X=atributos(a,i,g,W,prev),k=indices[u++]
   grupos.push({id,W,pos:i+1,oculto:a.join(' '),...X,doble:+(w[k+1]==='ihe'),voz:w.join(' ')})
  }
  assert(u===indices.length)
 }
}
assert(!cruces&&grupos.length===108&&grupos.filter(t=>t.doble).length===8)
for(const [zona,f] of Object.entries({todas:t=>true,Aa7:t=>t.id==='Aa7',sinAa7:t=>t.id!=='Aa7',sinAb8:t=>t.id!=='Ab8',sinAmbas:t=>!['Aa7','Ab8'].includes(t.id)})){
 for(const conTau of [0,1]){
  const a=grupos.filter(t=>f(t)&&(!conTau||t.tau))
  for(const p of ['inicial','tau','inicial_tau','pipiri','par2','par3','par4']){
   const vp=a.filter(t=>t[p]&&t.doble).length,fp=a.filter(t=>t[p]&&!t.doble).length
   const vn=a.filter(t=>!t[p]&&!t.doble).length,fn=a.filter(t=>!t[p]&&t.doble).length
   res.push({zona,solo_ante_tau:conTau,p,n:a.length,vp,fp,vn,fn,aciertos:vp+vn})
  }
 }
}
tabla('copiaOculta',grupos)
tabla('repeticionesOrales',otros)
tabla('reglasIhe',res)

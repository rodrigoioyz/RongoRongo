'use strict'
// B958. Una sola sustitución antes de ki sin anticipar la palabra que la reemplaza.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs')
const verbos='oho rere noho moe tu tuu iri kake heke tere tomo'.split(' ')
const voz=w=>glosa(w).trim().replace(/\s+/g,' ')
const D=datos('RRC'),L=[],huecos=new Map()
for(const {id,y} of D)for(const [j,w] of y.entries()){
 const a=voz(w),b=voz(y[j+1]||[])
 for(const unir of [0,1]){
  if(unir&&!b.startsWith('ki '))continue
  const p=(unir?a+' '+b:a).split(' '),c=a.split(' ').length
  for(let i=0;i<c;i++){
   const k=p.indexOf('ki',i+1)
   if(k<0||k===p.length-1||unir&&k!==c)continue
   const marco=p.map((v,h)=>h===i?'_':v).join(' '),x=p[i]
   const r={id,W:j+1,fin:j+1+unir,unir,i:i+1,x,marco,voz:a+(unir?' / '+b:''),despues:voz(y[j+1+unir]||[])||'-'}
   if(!huecos.has(marco))huecos.set(marco,[])
   huecos.get(marco).push(r)
   if(verbos.includes(x))L.push(r)
  }
 }
}
const P=[],Q=[]
for(const [marco,z] of huecos)for(let i=0;i<z.length;i++)for(let j=i+1;j<z.length;j++){
 const a=z[i],b=z[j]
 if(a.x===b.x||![a,b].some(t=>verbos.includes(t.x)))continue
 const row={marco,A:a.id+'#'+a.W,B:b.id+'#'+b.W,x:a.x,y:b.x,enteros:+(!a.unir&&!b.unir),ambos:+[a,b].every(t=>verbos.includes(t.x)),oho:+[a.x,b.x].includes('oho'),textoA:a.voz,textoB:b.voz}
 P.push(row)
}
for(const r of L){
 const {id,W,fin}=r,{g}=D.find(t=>t.id===id)
 const zona=g.filter(t=>t.W>=W-2&&t.W<=fin+2)
 const k=zona.filter(t=>t.xs.includes(226))
 Q.push({...r,centros:k.map(t=>t.W).join('|')||'-',grupos:k.map(t=>t.ref).join('|')||'-',zona:zona.map(t=>t.ref+'='+t.raw).join('|')||'-'})
}
assert.equal(D.length,83);assert.equal(D.reduce((s,t)=>s+t.y.length,0),4222)
module.exports={P,Q,D,voz,verbos}
if(require.main===module){tabla('marcos226',Q);tabla('relevo226',P)}

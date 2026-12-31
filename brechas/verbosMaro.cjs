'use strict'
// B840. M22 tras las correcciones. Una sola voz. Ninguna equivalencia entre índices
// de palabra y números de signo. No se infieren significados de las etiquetas.
const {tabla,assert}=require('./base.cjs')
const {D,nombre}=require('./voz062.cjs')
const {series}=require('./tercera003.cjs')
const {forma}=require('./separacion3.cjs')
const R=series('RRC')
const voces={hahau:[81],otroHahau:[384],here:[181],mau:[64],mauAcento:[801],mauAmbos:[64,801],huki:[110],hahaua:[574],haua:[800]}
const datos=[],contrastes=[],pares=[],variantes=[]
assert.equal(D.length,83)
const lineas=D.map(({id,y})=>{
 const a=R.get(nombre(id,'RRC')).map(t=>forma('RRC',t))
 return {id,y,a}
})
for(const {id,y,a} of lineas)for(const [i,w] of y.entries()){
 const cod=w.filter(k=>Object.values(voces).flat().includes(k))
 if(cod.length||w.includes(76))datos.push({id,W:i+1,voz:w.join('.'),indices:cod.join(',')||'-',
  maro:+w.includes(76),linea59:+a.includes('59'),linea62:+a.includes('62'),linea3:+a.includes('3')})
 for(const [j,z] of w.entries())if(z===3||z===36){
  const clave=w.map((t,k)=>k===j?'_':t).join('.')
  variantes.push({id,W:i+1,j:j+1,z,clave})
 }
}
for(const a of variantes.filter(t=>t.z===3))for(const b of variantes.filter(t=>t.z===36&&t.clave===a.clave))
 pares.push({patron:a.clave,te:a.id+'#'+a.W,to:b.id+'#'+b.W,mismaLinea:+(a.id===b.id)})
for(const [etiqueta,cod] of Object.entries(voces))for(const restringir of [0,1])for(const excluirBv12 of [0,1]){
 const L=lineas.filter(t=>!excluirBv12||t.id!=='Bv12')
 const cumple=w=>w.some(k=>cod.includes(k))&&(!restringir||w.includes(76))
 const si=L.filter(t=>t.y.some(cumple)),no=L.filter(t=>!t.y.some(cumple))
 const cuenta=(l,k)=>l.filter(t=>t.a.includes(String(k))).length
 contrastes.push({etiqueta,cod:cod.join(','),conMaro:restringir,excluirBv12,
  segmentos:L.reduce((s,t)=>s+t.y.filter(cumple).length,0),lineas:si.length,con59:cuenta(si,59),
  con62:cuenta(si,62),con3:cuenta(si,3),resto:no.length,resto59:cuenta(no,59),resto62:cuenta(no,62),
  donde:si.map(t=>t.id).join(',')||'-'})
}
assert.equal(datos.filter(q=>q.maro).length,127)
assert(pares.some(t=>t.te==='Bv12#32'&&t.to==='Bv12#30'))
tabla('verbosMaro',datos)
tabla('lineasVerbos',contrastes)
tabla('alternanciaTeTo',pares)
console.log('Patrones distintos te/to',new Set(pares.map(t=>t.patron)).size)

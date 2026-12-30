'use strict'
const {salida,leer}=require('./base.js'),assert=require('node:assert/strict')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const incluye=(id,i)=>id==='Hv9'&&i>=17&&i<=53||id==='Pv10'&&i>=29&&i<=56||id==='Pv11'&&i===1
const pares=[],excluidos=[]
for(const [id,l] of Object.entries(T)){
 const gs=l.replace(/\*$/,'').split('-')
 gs.forEach((r,i)=>{
  if(incluye(id,i+1))return
  const a=r.replace(/(^|[.:;])0+(?=\d)/g,'$1').split('.')
  if(a.length!==2||!a.some(x=>['10','10f'].includes(x)))return
  if(!a.every(t=>/^[1-9]\d*[a-zA-Z]*$/.test(t)&&parseInt(t)!==999)||a.every(t=>parseInt(t)===10)){
   excluidos.push([id,i+1,r]);return
  }
  const k=a.findIndex(x=>['10','10f'].includes(x))
  pares.push({id,G:i+1,forma:a[k],base:a[1-k],pos:k})
 })
}
function agrupar(forma,simple){
 const p=pares.filter(t=>t.forma===forma&&(!simple||/^\d+$/.test(t.base)))
 const bases=[...new Set(p.map(t=>t.base))].sort((a,b)=>parseInt(a)-parseInt(b))
 const contar=a=>[0,1].map(k=>a.filter(t=>t.pos===k).length)
 const porBase=bases.map(x=>[x,...contar(p.filter(t=>t.base===x))])
 const ambas=porBase.filter(([,l,r])=>l*r>0)
 const enLinea=ambas.flatMap(([x])=>[...new Set(p.filter(t=>t.base===x).map(t=>t.id))].flatMap(id=>{
  const a=p.filter(t=>t.id===id&&t.base===x)
  return contar(a).every(Boolean)?[[id,x,a.map(t=>[t.G,t.pos])]]:[]
 }))
 return {forma,simple,n:p.length,pos:contar(p),porBase,ambas,enLinea}
}
const datos=['10','10f'].flatMap(t=>[true,false].map(s=>agrupar(t,s)))
assert.deepEqual(datos[0].pos.reduce((a,b)=>a+b),datos[0].n)
const espejos=pares.flatMap(a=>pares.filter(b=>a.id===b.id&&a.G+2===b.G&&a.base===b.base&&a.forma===b.forma&&a.pos!==b.pos)
 .map(b=>({a,b,centro:T[a.id].split('-')[a.G]})))
salida('ordenDiezHP',{objetos:Object.keys(JSON.parse(leer('tablets.json'))).length,datos,pares,excluidos,espejos})

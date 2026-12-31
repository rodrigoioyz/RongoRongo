'use strict'
// B760. node brechas/entorno205H11.cjs cotejo [--verificar]
const {assert,tabla}=require('./base.cjs')
const {campos,agrupar}=require('../variantes/literal.cjs')
const {clases,capas}=require('../signo028/base.cjs')
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const incluye=(t,n)=>(t?.txt.match(/\d+/g)||[]).some(x=>+x===n)
const censo=[],pares=[]
for(const [id,a] of lineas)for(const [i,t] of a.entries()){
 if(!incluye(t,205))continue
 const q=a[i+1],r=a[i+2]
 censo.push({lugar:t.loc,antes:a[i-1]?.txt||'-',grupo:t.txt,estado:t.motivo,despues:q?.txt||'-',
  estadoDerecho:q?.motivo||'fin',final:r?.txt||'-',interno:+incluye(t,700),
  vecino:+(!q?.marca&&incluye(q,700))})
}
assert.deepEqual(censo.filter(z=>z.vecino).map(z=>z.lugar).sort(),['Er5#15','Ia11#45','Ia11#8'])
assert.deepEqual(censo.filter(z=>z.interno).map(z=>z.lugar),['Hv2#22'])
const valido=u=>u&&u.x>0&&u.x<999&&u.x!==128
for(const c of clases){
 for(const [id,a] of capas[c])for(const [i,t] of a.entries()){
  if(t.x!==205)continue
  const k=i-t.k+1,j=k+t.n,q=a[j]
  if(!q)continue
  const mismo=a.slice(k,j).some(u=>u.x===700)
  const der=q.g===t.g+1&&a.slice(j,j+q.n).every(valido)&&a.slice(j,j+q.n).some(u=>u.x===700)
  if(!mismo&&!der)continue
  pares.push({capa:c,linea:id,campo:t.g,antes:a[k-1]?.raw||'-',grupo:t.raw,
   derecha:q.raw,final:a[j+q.n]?.raw||'-',tipo:mismo?'interno':'dos campos'})
 }
 const x=pares.filter(z=>z.capa===c)
 assert.equal(x.filter(z=>z.tipo==='interno').length,1)
 assert.deepEqual(x.filter(z=>z.tipo==='dos campos').map(z=>[z.linea,z.campo]),[[c==='D2'?'Ia1':'Ia11',8],[c==='D2'?'Ia1':'Ia11',45]])
}
tabla('entorno205H11',censo)
tabla('pares205H11',pares)
console.log('OK',censo.length,'campos, incluidos los dudosos')

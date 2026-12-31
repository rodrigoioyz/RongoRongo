'use strict'
// B817. Dos extremos de la voz que no incluyen ni hua, ni henua, ni tagata.
// No elegir la distribución de longitudes por las palabras internas.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const {keys,val}=require('./basesAccion.cjs')
const tara=s=>s?.some((v,i)=>v===108&&s[i+1]===110)
const pares=[],rutas=[],controles=[],campos=[]
for(const {nombre,id,x,y,c} of corpus()){
 const p=i=>Math.floor((i+.5)*y.length/x.length)
 const voz=y.flatMap((s,j)=>tara(s)?[j]:[])
 const marcas=x.flatMap((a,i)=>a.join('.')==='755'?[i]:[])
 for(const j of voz){
  const cercanas=marcas.filter(i=>Math.abs(j-p(i))<=1)
  controles.push({c,id,w:j+1,todas:marcas.map(i=>i+1).join(',')||'-',
   cerca:cercanas.map(i=>i+1).join(',')||'-',exacto:+cercanas.some(i=>p(i)===j),
   maro6:+!!y[j+6]?.includes(76)})
 }
 for(const i of marcas)for(const j of voz){
  if(Math.abs(p(i)-j)>1)continue
  const k=x.findIndex((a,t)=>t>i&&a.at(-1)===3)
  const l=y.findIndex((a,t)=>t>j&&a.includes(76))
  if(k<0||l<0||x.slice(i,k+1).some(a=>a.includes(0)))continue
  const xs=x.slice(i,k+1),ys=y.slice(j,l+1)
  pares.push({c,id,g:i+1,w:j+1,h:k+1,z:l+1,grupos:xs.length,componentes:xs.flat().length,
   segmentos:ys.length,tramo:xs.map(a=>a.join('.')).join(' ')})
  if(id!=='Bv3')continue
  assert(xs.flat().join('.')==='755.116.206.74.50.381.3')
  for(const [u,n] of xs.flat().entries())campos.push({c,id,pos:i+1+u,numero:n,w:j+1+u,voz:ys[u].join('.')})
  // Primer extremo fijo. Si el último es compuesto se permite que cubra varios
  // segmentos, siempre terminando en el segmento con maro.
  function ruta(v){
   const u=v.length
   if(u===xs.length){
    if(v.reduce((a,b)=>a+b,0)!==ys.length)return
    let r=j
    const asignacion=v.map(n=>{const a=Array.from({length:n},(_,d)=>r+1+d);r+=n;return a})
    const a=asignacion[2],b=asignacion[3]
    const dentro=+v.every((n,t)=>n<=xs[t].length)
    rutas.push({c,id,longitudes:v.join('.'),limiteComponentes:dentro,
     compuesto:a.join(','),centro50:b.join(','),siguiente:asignacion[4].join(','),
     conW6:+b.includes(6),soloW6:+(b.join(',')==='6')})
    return
   }
   const max=u===0||u===xs.length-1&&xs[u].length===1?1:3
   for(let n=1;n<=max;n++)ruta([...v,n])
  }
  ruta([])
 }
}
const rrc=keys.filter(k=>k.startsWith('Bb3-')).slice(1,6).map(k=>val(k)).join(' ')
assert.equal(rrc,'755 116 200.74 50 381.3')
assert.equal(campos.length,14)
tabla('entre755',pares)
tabla('tarahuki755',controles)
tabla('rutas755',rutas)
tabla('campos755',campos)

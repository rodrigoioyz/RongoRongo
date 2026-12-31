'use strict'
// B818. Elegir los límites con dos 060 y dos vae oho, sin ave, 022, 755 ni 003.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const {keys,val}=require('./basesAccion.cjs')
const lineas=[],cotejo=[],rutas=[]
for(const {nombre,id,x,y,c} of corpus()){
 const a=x.flatMap((s,i)=>s.join('.')==='60'?[i]:[])
 const b=y.flatMap((s,i)=>s.some((n,k)=>n===209&&s[k+1]===27)?[i]:[])
 const ref=v=>v.map(n=>n+1).join(',')||'-'
 lineas.push({c,id,nombre,g:ref(a),w:ref(b),g2:+(a.length>=2),w2:+(b.length>=2)})
 if(a.length!==2||b.length!==2)continue
 const xs=x.slice(a[0],a[1]+1),ys=y.slice(b[0],b[1]+1)
 assert(!xs.flat().includes(0))
 assert.equal(xs.flat().length,ys.length)
 for(const [i,v] of xs.flat().entries())cotejo.push({c,id,i:i+1,v,w:b[0]+i+1,voz:ys[i].join('.')})
 const aves=xs.flatMap((v,t)=>v.includes(600)?[t]:[])
 const centrales=xs.findIndex(v=>v.includes(22))
 const manu=ys.flatMap((v,t)=>v.includes(40)?[t]:[])
 const huki=ys.findIndex(v=>v.includes(176))
 assert.equal(aves.length,2)
 assert.equal(manu.length,2)
 // Falta un segmento. Darlo sucesivamente a cada grupo interior sin saltos.
 assert.equal(xs.length+1,ys.length)
 for(let u=1;u<xs.length-1;u++){
  const abarca=(t,d)=>+(d===t+(t>u?1:0)||t===u&&d===t+1)
  const ave1=abarca(aves[0],manu[0]),ave2=abarca(aves[1],manu[1])
  rutas.push({c,id,doble:a[0]+u+1,grupo:xs[u].join('.'),ave1,ave2,ambas:ave1*ave2,
   huki22:abarca(centrales,huki),compuesto:+(xs[u].length>1)})
 }
}
const rrc=keys.filter(k=>k.startsWith('Bb4-')&&+k.slice(-3)>=14&&+k.slice(-3)<=19).map(k=>val(k))
assert.equal(rrc.join(' '),'60 755 600 29 22.600 60')
assert.equal(rutas.length,8)
tabla('dobleVae',cotejo)
tabla('vaeLineas',lineas)
tabla('vaeRutas',rutas)

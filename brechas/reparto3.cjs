'use strict'
// B826. No se permite que el término buscado elija los límites.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const anclas=[],rutas=[]
const idx=(a,f)=>a.flatMap((t,i)=>f(t,i)?[i]:[])
for(const {id,c,x,y} of corpus()){
 const a=idx(x,t=>t.join('.')==='755'),b=idx(x,t=>t.join('.')==='2.600')
 const h=idx(y,t=>t.some((n,i)=>n===108&&t[i+1]===110))
 const k=idx(y,(t,i)=>t.includes(228)&&y[i+1]?.includes(40))
 if(!b.length&&!k.length)continue
 const uno=u=>u.map(i=>i+1).join(',')||'-'
 anclas.push({c,id,g755:uno(a),g2_600:uno(b),wTaraHuki:uno(h),wInoinoManu:uno(k)})
 if([a,b,h,k].some(t=>t.length!==1)||a[0]>=b[0]||h[0]>=k[0])continue
 const d=x.slice(a[0]+1,b[0]).flatMap((g,i)=>g.map(v=>({v,g:i+a[0]+2})))
 const n=k[0]-h[0]-1
 if(d.some(t=>!t.v)||d.length!==n+1)continue
 for(let j=0;j<d.length-1;j++){
  const grupos=d.flatMap((t,i)=>i===j?[d.slice(j,j+2)]:i===j+1?[]:[[t]])
  const lugar=z=>grupos.findIndex(t=>t.some(w=>w.v===z))
  const pos=z=>lugar(z)+h[0]+2
  const solo=z=>grupos[lugar(z)].length===1
  rutas.push({c,id,fusion:d[j].v+'+'+d[j+1].v,interna:+(d[j].g===d[j+1].g),
   reparto:grupos.map(t=>t.map(v=>v.v).join('+')).join(' / '),w50:pos(50),w3:pos(3),w405:pos(405),
   solo3:+solo(3),solo405:+solo(405),maro:+y[pos(3)-1].includes(76),manu:+y[pos(405)-1].includes(40)})
 }
}
assert(rutas.length>0&&rutas.every(t=>t.id==='Bv3'))
tabla('limites3',anclas)
tabla('reparto3',rutas)

'use strict'
// B844. Ancla 040 / marama por igualdad de recuentos y rango.
// Ventanas de cero, uno y dos W adicionales. Se indican las líneas excluidas.
const {tabla,assert}=require('./base.cjs')
const {D}=require('./voz062.cjs')
const {ed}=require('./tercera003.cjs')
const {grupos}=require('./personasMaro.cjs')
const audit=[],filas=[],suma=[],cambios=[]
for(const c of ed){
 for(const {id,y} of D){
  const a=grupos(c,id),j=a.flatMap((t,i)=>t.x===40?[i]:[]),k=y.flatMap((w,i)=>w.includes(77)?[i]:[])
  if(!j.length&&!k.length)continue
  const usar=+(j.length===k.length)
  audit.push({c,id,graficos:j.length,orales:k.length,usar,G:j.map(i=>a[i].g).join(',')||'-',W:k.map(i=>i+1).join(',')||'-'})
  if(!usar)continue
  for(const [r,i] of j.entries()){
   const w=k[r],z=y.slice(w,w+3),d=v=>+(a[i+v]?.x===3),h=v=>+(z[v]?.includes(76)??false)
   const det=z.map(q=>q.join('.')).join('/')
   filas.push({c,id,rango:r+1,G:a[i].g,K:a[i].k,grupo:a[i].raw,siguiente:a[i+1]?.raw||'-',
    antes3:d(-1),despues3:d(1),interno:+(d(1)&&a[i].g===a[i+1].g),W:w+1,voz:det,
    W0:h(0),W1:h(1),W2:h(2),disponibles:z.length})
  }
 }
 for(const omitir of ['-','Ab3','A','C']){
  const L=filas.filter(t=>t.c===c&&!t.id.startsWith(omitir))
  for(const ventana of [0,1,2])for(const criterio of ['despues3','interno','antes3']){
   const ac=t=>+Array.from({length:ventana+1},(_,i)=>t['W'+i]).some(Boolean)
   const p=L.filter(t=>t[criterio]),q=L.filter(t=>!t[criterio])
   suma.push({c,omitir,ventana,criterio,con:p.length,maroCon:p.filter(ac).length,sin:q.length,
    maroSin:q.filter(ac).length,incompletas:L.filter(t=>t.disponibles<ventana+1).length})
   // Contraste informativo: dos anclas en una misma línea, una con 003 y otra sin él.
   if(omitir==='-'&&criterio==='despues3')for(const t of p)for(const u of q)if(t.id===u.id)
    cambios.push({c,ventana,id:t.id,Gcon:t.G,Gsin:u.G,Wcon:t.W,Wsin:u.W,maroCon:ac(t),maroSin:ac(u)})
  }
 }
}
assert.equal(filas.filter(t=>t.c==='RRC').length,36)
tabla('filtroLunas',audit)
tabla('lunasMaro',filas)
tabla('ventanasLuna',suma)
tabla('paresLuna',cambios)

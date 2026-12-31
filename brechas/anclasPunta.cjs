'use strict'
// B886. Mantener libres todos los puestos intermedios y mostrar los casos sin pareja.
const {tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras,pares}=require('./marcasPunta.cjs')
const voz=[],calcos=[],dobles=[],dos=[]
for(const c of ed)for(const {id,y,g} of datos(c)){
 const A=y.map(palabras)
 for(const [j,u] of g.entries()){
  const v=g[j+1],z=g[j+2]
  if(!v||u.corte!==v.corte)continue
  if(u.xs.includes(45)&&v.xs.includes(4)){
   const p=pares.filter(t=>t.id===id&&t.primero==='hokohuki'&&Math.abs(t.W-u.W)<=2&&Math.abs(t.fin-v.W)<=2)
   dos.push({c,id,G:u.g,forma:u.raw+' '+v.raw,W:u.W,pares:p.map(t=>t.W).join('/')||'-',contexto:y.slice(Math.max(0,u.W-3),v.W+2).map(glosa).join(' / ')})
  }
  if(!z||u.corte!==z.corte)continue
  const tipo=u.xs.includes(7)&&z.xs.some(x=>c==='RRC'?x===70:[70,154,156].includes(x))?'rei_vai':
   u.n===1&&u.x===8&&z.n===1&&z.x===8?'raa_raa':''
  if(tipo)calcos.push({c,tipo,id,G:u.g,W:u.W,antes:u.raw,medio:v.raw,fin:z.raw,luego:g[j+3]?.raw||'-'})
 }
 if(c!=='RRC')continue
 for(let j=0;j<A.length-2;j++){
  const tipo=A[j].includes('rei')&&A[j+2].includes('vai')?'rei_vai':
   A[j].includes('raa')&&A[j+2].includes('raa')?'raa_raa':''
  if(tipo)voz.push({tipo,id,W:j+1,antes:glosa(y[j]),medio:glosa(y[j+1]),fin:glosa(y[j+2]),luego:glosa(y[j+3]||[])})
 }
}
for(const c of ed){
 for(const t of calcos.filter(t=>t.c===c&&t.tipo==='rei_vai')){
  const u=calcos.find(r=>r.c===c&&r.id===t.id&&r.tipo===t.tipo&&r.G===t.G+3)
  if(!u)continue
  for(const v of voz.filter(r=>r.id===t.id&&r.tipo===t.tipo)){
   const w=voz.find(r=>r.id===t.id&&r.tipo===t.tipo&&r.W===v.W+3)
   if(w)dobles.push({c,id:v.id,G:t.G,W:v.W,dist1:v.W-t.W,dist2:w.W-u.W,g1:t.medio,g2:u.medio,w1:v.medio,w2:w.medio,
    tercera:voz.some(r=>r.id===t.id&&r.tipo===t.tipo&&r.W===w.W+3)?1:0})
  }
 }
}
assert(dobles.length===8)
tabla('anclasVoz',voz)
tabla('anclasPunta',calcos)
tabla('paresBv9',dobles)
tabla('previo045',dos)

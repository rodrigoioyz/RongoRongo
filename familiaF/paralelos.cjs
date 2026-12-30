'use strict'
const {tramos,agrupar,assert}=require('./base.cjs')
const {pares}=require('../variantes/cruce.cjs')
const vecinos=[-2,-1,1,2]
const a=(t,k)=>tramos[t.j][t.i+k]
const sitio=t=>({ref:t.ref,forma:t.forma,...pares.get(t.ref)})
const ventana=t=>[-2,-1,0,1,2].map(i=>a(t,i))
function mostrar(b){return b.map((t,j)=>t.forma+(j===b.length-1?'':t.sep)).join('')}
const grupos=agrupar(tramos.flat().filter(t=>t.objetivo&&a(t,-2)&&a(t,2)),t=>ventana(t).map(x=>x.base).join('/'))
const candidatos=[]
const igual=(x,y)=>x&&y&&(x.forma===y.forma||x.objetivo&&y.objetivo&&x.base===y.base)
const porRef=new Map(tramos.flat().map(t=>[t.ref,t]))
for(const g of grupos.values())for(const t of g.filter(t=>t.y))for(const u of g.filter(t=>!t.y)){
 const marcas=vecinos.filter(i=>a(t,i).forma!==a(u,i).forma)
 const cortes=[-2,-1,0,1].filter(i=>a(t,i).sep!==a(u,i).sep)
 const libre=vecinos.every(i=>igual(a(t,i),a(u,i)))
 const estricto=!marcas.length&&!cortes.length
 const solapado=t.j===u.j&&Math.abs(t.i-u.i)<5
 const nivel=estricto?'estricto':libre&&!cortes.length?'solo_f':libre?'otra_union':'otra_grafia'
 const par={base:t.base,con:sitio(t),sin:sitio(u),familias:[t.familia,u.familia],ventanas:[t,u].map(x=>mostrar(ventana(x))),
  marcas,cortes,solapado,nivel}
 if(libre){
  let i=-2,k=2
  while(igual(a(t,i-1),a(u,i-1)))i--
  while(igual(a(t,k+1),a(u,k+1)))k++
  const rango=x=>tramos[x.j].slice(x.i+i,x.i+k+1)
  par.extension=[t,u].map(x=>({inicio:a(x,i).ref,fin:a(x,k).ref,texto:mostrar(rango(x))}))
 }
 candidatos.push(par)
}
// Componentes conexos por cualquier solapamiento físico de ventanas de cinco.
function zonas(c){
 const z=[]
 for(const p of c){
  const refs=[p.con,p.sin].flatMap(t=>ventana(porRef.get(t.ref)).map(v=>v.ref))
  const comunes=z.filter(b=>refs.some(r=>b.refs.has(r)))
  const nueva={refs:new Set(refs),pares:[[p.con.ref,p.sin.ref]]}
  for(const b of comunes){
   z.splice(z.indexOf(b),1)
   for(const r of b.refs)nueva.refs.add(r)
   nueva.pares.push(...b.pares)
  }
  z.push(nueva)
 }
 return z.map(b=>b.pares)
}
const clases=Object.fromEntries(['estricto','solo_f','otra_union','otra_grafia'].map(n=>[n,candidatos.filter(t=>t.nivel===n).length]))
const amplios=candidatos.filter(t=>['estricto','solo_f'].includes(t.nivel))
const resumen={centros:[...grupos.values()].flat().length,pares:candidatos.length,clases,
 solapados:candidatos.filter(p=>p.solapado).length,zonasTodas:zonas(candidatos),
 zonasEstrictas:zonas(candidatos.filter(t=>t.nivel==='estricto')),zonasSoloF:zonas(amplios),
 zonasAdmitiendoUnion:zonas(candidatos.filter(t=>t.nivel!=='otra_grafia'))}
assert.equal(Object.values(clases).reduce((a,b)=>a+b,0),candidatos.length)
if(require.main===module)console.log(JSON.stringify({resumen,candidatos},null,1))
module.exports={resumen,candidatos,a,mostrar,igual,porRef}

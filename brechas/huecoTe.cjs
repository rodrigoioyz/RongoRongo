'use strict'
// B934. Mismo prefijo y una sola palabra final oculta. Se predice un puesto por estrato.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{palabras}=require('./marcasPunta.cjs')
const {ed}=require('./tercera003.cjs'),{barra}=require('./matrizTrama.cjs')
const prev=['ki','i','ko','ma','o','e','mo','a','no','ka']
const ficha=[],res=[],externa=[],porlinea=[],elegidas=[]
for(const c of ed)for(const tipo of ['M','L','barras','050','sinMano','P']){
 if(tipo==='P'&&c!=='RRC')continue
 for(const marco of ['literal','final']){
 const grupos=[]
 for(const {id,g,y}of datos(c)){
  const G=g.filter(t=>{
   const b=barra(t,c)
   return tipo==='M'?b&&b!=='L':tipo==='sinMano'?b&&b!=='L'&&!t.xs.includes(6):tipo==='050'?t.xs.includes(50):tipo==='barras'?!!b:tipo===b
  })
  if(!G.length)continue
  const F={}
  for(const [j,w]of y.entries()){
   const v=palabras(w)
   if(v.at(-2)!=='te'||v.length<2||w.length!==v.length)continue
   const pref=marco==='literal'?v.slice(0,-1).join(' '):prev.includes(v.at(-3))?v.at(-3)+' te':'te'
   const d=Math.min(...G.map(t=>Math.abs(j+1-t.W)))
   const ref=G.filter(t=>Math.abs(j+1-t.W)===d).map(t=>t.ref).join('/')
   ;(F[pref]??=[]).push({W:j+1,d,ref,voz:v.join(' '),H:+['henua','fenua'].includes(v.at(-1))})
  }
  for(const [pref,L]of Object.entries(F)){
   const n=L.length,h=L.filter(t=>t.H).length
   if(n<2)continue
   const d=Math.min(...L.map(t=>t.d)),win=L.filter(t=>t.d===d)
   const z={c,tipo,marco,id,pref,n,h,d,empate:win.length,ac:win.filter(t=>t.H).length}
   if(marco==='literal'&&tipo==='M'&&d<=2)externa.push({...z,puestos:win.map(t=>t.W).join('/'),refs:win.map(t=>t.ref).join('|'),voces:win.map(t=>t.voz).join('|')})
   if(!h||h===n)continue
   grupos.push(z)
   if(tipo==='M'&&marco==='literal')for(const t of L)ficha.push({...z,...t,escogido:+(t.d===d)})
  }
 }
 for(const zona of ['todo','sinA','sinB','sinC','sinE','sinKi','sinAa2'])for(const limite of [2,999]){
  const a=grupos.filter(z=>z.d<=limite&&(zona==='todo'||(zona==='sinKi'?!z.pref.split(' ').includes('ki'):!z.id.startsWith(zona.slice(3)))))
  let dist=[1],esp=0,obs=0,n=0
  for(const z of a)if(z.empate===1){
   const p=z.h/z.n,b=Array(dist.length+1).fill(0)
   dist.forEach((s,j)=>{b[j]+=s*(1-p);b[j+1]+=s*p})
   dist=b;esp+=p;obs+=z.ac;n++
  }
  assert(Math.abs(dist.reduce((s,p)=>s+p,0)-1)<1e-8)
  res.push({c,tipo,marco,zona,limite,grupos:a.length,lineas:new Set(a.map(t=>t.id)).size,min:a.filter(t=>t.ac===t.empate).length,max:a.filter(t=>t.ac).length,n,obs,esp:+esp.toFixed(4),cola:+dist.slice(obs).reduce((s,p)=>s+p,0).toPrecision(7)})
 }
 }
}
tabla('huecoTe',res)
tabla('opcionesTe',ficha)
tabla('abiertosTe',externa)
for(const c of ed)for(const modo of ['todos','uno'])for(const zona of ['todo','sinA','sinKi','sinAa2'])for(const r of [0,1,2]){
 const a=externa.filter(t=>t.c===c&&t.d<=r&&(zona==='todo'||(zona==='sinKi'?!t.pref.split(' ').includes('ki'):!t.id.startsWith(zona.slice(3)))))
 const b=a.sort((x,y)=>x.d-y.d||y.n-x.n||(x.pref<y.pref?-1:x.pref>y.pref?1:0))
 const l=modo==='todos'?b:b.filter((t,j)=>b.findIndex(u=>u.id===t.id)===j)
 const n=l.length,esp=l.reduce((s,z)=>s+z.h/z.n,0)
 let dist=[1]
 for(const t of l){
  const p=t.h/t.n,q=Array(dist.length+1).fill(0)
  dist.forEach((v,j)=>{q[j]+=v*(1-p);q[j+1]+=v*p})
  dist=q
 }
 const min=l.filter(t=>t.ac===t.empate).length,max=l.filter(t=>t.ac).length
 const cola=modo==='uno'&&min===max?+dist.slice(min).reduce((s,p)=>s+p,0).toPrecision(7):'-'
 if(modo==='uno'&&zona==='todo'&&r===2)elegidas.push(...l)
 porlinea.push({c,modo,zona,r,n,lineas:new Set(l.map(t=>t.id)).size,conH:l.filter(t=>t.h).length,min,max,esp:+esp.toFixed(4),cola})
}
tabla('lineasTe',porlinea)
tabla('elegidasTe',elegidas)

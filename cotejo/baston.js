'use strict'
const {leer,csv,salida}=require('./base.js'),assert=require('node:assert/strict')
const raw=leer('I.csv').split('\n').map(l=>l.split(',')).sort((a,b)=>+a[0].slice(2)-b[0].slice(2))
const t=raw.flatMap(([l,s])=>s.split('-').map((u,j)=>{
 const h=u.replace(/\([^)]*\)/g,'').match(/\d+/)?.[0]
 assert.ok(h,u)
 return {l,p:j+1,u,h}
}))
const mk=t.flatMap((v,j)=>/^999[ht]?$/.test(v.u)?[j]:[])
const otros=t.filter(v=>v.h==='999'&&!/^999[ht]?$/.test(v.u))
const cortes=csv('staff_stretches.csv')
assert.equal(mk.length-1,cortes.length)
const dif=[],cruces=[]
for(const [k,r] of cortes.entries()){
 const lista=t.slice(mk[k]+1,mk[k+1]).filter(t=>t.h!=='000')
 const a=lista.map(t=>t.h),b=r.head_signs.split(' ')
 if(lista[0]?.l!==lista.at(-1)?.l)cruces.push(+r.stretch)
 if(a.join(' ')===r.head_signs)continue
 let j=0
 while(j<a.length&&a[j]===b[j])j++
 const ajusta=b.slice(0,j).concat(b.slice(j+1)).join(' ')===a.join(' ')
 dif.push({num:+r.stretch,j,ajusta,original:lista.slice(j-3,j+3),otro:b.slice(j-3,j+4)})
}
const seg=csv('staff_triads.csv').map(r=>({n:+r.segment,h:r.head_signs.split(' ')}))
const sedes=seg.filter(r=>r.h.includes('013')).map(r=>{
 const i=r.h.indexOf('013'),v=t.flatMap((x,j)=>x.h==='013'?[t.slice(j-i,j-i+r.h.length)]:[])
 const candidatas=v.filter(a=>a.map(z=>z.h).join(' ')===r.h.join(' '))
 return {n:r.n,h:r.h,candidatas}
})
// Resolver el segmento muy corto sin reutilizar los otros ejemplares.
const fijas=new Set(sedes.filter(s=>s.candidatas.length===1).flatMap(s=>s.candidatas[0]))
for(const r of sedes){
 const opciones=r.candidatas.length===1?r.candidatas:r.candidatas.filter(l=>!l.some(v=>fijas.has(v)))
 assert.equal(opciones.length,1)
 r.lugar=opciones[0].map(v=>v.l+'#'+v.p)
}
const ternas=seg.filter(r=>r.h.length===3)
const cuenta=['013','021','027','090','110','200'].map(x=>{
 const filas=ternas.filter(r=>r.h[1]===x)
 return {x,centros:filas.map(t=>[t.n,...t.h]),xyz:[0,1,2].map(i=>ternas.filter(r=>r.h[i]===x).length),
 total:seg.flatMap(r=>r.h).filter(y=>y===x).length,tras090:filas.filter(r=>r.h[0]==='090').map(r=>r.n)}
})
salida('baston',{marcas:mk.length,otros,tramos:cortes.length,cruces,dif,segmentos:seg.length,ternas:ternas.length,cuenta,sedes})

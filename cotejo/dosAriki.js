'use strict'
const {L,T,M,O,num,componentes,capa}=require('./exacto522f'),{salida}=require('./base')
const nucleo=x=>[99,522,523].includes(x)
const amplio=x=>x===99||(x>=520&&x<=529)
const pares=(a,p)=>a.flatMap((t,i)=>p(t)&&i&&p(a[i-1])?[i]:[])
const orales=L.flatMap(({id,f})=>f.flatMap(t=>t.voz.includes(48)&&t.voz.includes(345)?[{id,...t}]:[]))
const busqueda=O.map(o=>capa(o).flatMap(({id,g,filas:f})=>{
 const l=pares(g,s=>s.some(amplio))
 if(!l.length)return []
 return [{id,pares:l.map(i=>({G:i,par:g.slice(i-1,i+1),final:i===g.length-1})),W:f.filter(t=>t.voz.includes(48))}]
}))
const signos=Object.entries(T).flatMap(([id,s])=>{
 const g=s.replace(/\*$/,'').split('-')
 return pares(g,t=>nucleo(num(t))).map(i=>({id,G:i,par:g.slice(i-1,i+1),final:i===g.length-1}))
})
const finales=M.map(m=>m.flatMap(([id,g])=>g.length>=2&&g.slice(-2).every(s=>s.length===1&&nucleo(s[0]))?[{id,ultimos:g.slice(-4)}]:[]))
const clasificacion=L.flatMap(({id,a,f})=>a.flatMap(t=>t.k.includes(523)?[{id,G:t.G,s:t.s,z:f[t.z].W,vecinos:a.slice(Math.max(0,t.G-2),t.G+1).map(t=>t.s),W:f.slice(Math.max(0,t.z-2),t.z+3)}]:[]))
const previa=L.flatMap(({id,a,f})=>a.flatMap(t=>t.k.length===2&&t.k[0]===6&&t.k[1]===74?[{id,G:t.G,s:t.s,centro:f[t.z].W,conHuaRima:f.filter(q=>q.voz.includes(70)&&q.voz.includes(50))}]:[]))
salida('dosAriki',{orales,busqueda,signos,finales,clasificacion,previa})

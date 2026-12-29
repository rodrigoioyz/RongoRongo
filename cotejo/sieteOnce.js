'use strict'
// B440. Seleccion por forma de grupo. La lista externa se consulta despues.
const {leer,salida}=require('./base.js'),assert=require('node:assert/strict')
const T=JSON.parse(leer('tablets.json'))
const filas=Object.values(T).flatMap(t=>Object.entries(t).map(([id,v])=>{
 const g=v.replace(/\*$/,'').split('-')
 const sitios=g.flatMap((t,i)=>/^(?:0*1|0*11)\.0*10$/.test(t.trim())?
  [{id,G:i+1,x:parseInt(t),antes:g[i-1]||null,despues:g[i+1]||null}]:[])
 return {id,sitios}
})).filter(t=>t.sitios.length).sort((a,b)=>b.sitios.length-a.sitios.length)
const serie=id=>filas.find(t=>t.id===id).sitios
// Posiciones, en orden de pareja, de Davletshin 2021, p. 135.
const rayado={Hv9:[17,22,30,33,39,48,51],Pv10:[29,32,39,42,46,52,55]}
for(const [id,v]of Object.entries(rayado))assert.deepEqual(serie(id).map(t=>t.G),v)
const parejas=serie('Hv9').map((h,i)=>{
 const p=serie('Pv10')[i]
 return {orden:i+1,h,p,iguales:h.x===p.x}
})
const complemento=filas.filter(f=>!Object.hasOwn(rayado,f.id)).flatMap(t=>t.sitios)
const cuenta=l=>[1,11].map(x=>l.filter(t=>t.x===x).length)
salida('sieteOnce',{filas,rayado,parejas,total:cuenta(filas.flatMap(t=>t.sitios)),fuera:cuenta(complemento)})

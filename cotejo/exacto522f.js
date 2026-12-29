'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


const {leer}=require('./base.js')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const num=s=>/^\d+[A-Za-z]*$/.test(s)?parseInt(s,10):0
const componentes=s=>s.split(/[.:;']/).map(num)
const proy=(i,n,m)=>Math.floor((i+.5)*m/n)
const L=capa(O[0]).map(({id,g,filas:f})=>{
 const r=T[id].replace(/\*$/,'').split('-')
 if(id.startsWith('Ev'))r.reverse()
 const n=r.length,m=f.length
 const ok=l=>l.filter((s,i)=>parseInt(s,10)===g[i][0]).length
 assert.equal(n,g.length,id)
 assert.ok(ok(r)>n/2&&ok(r)>ok(r.slice().reverse()),id)
 const a=r.map((s,i)=>({G:i+1,T:id.startsWith('Ev')?n-i:i+1,s,x:num(s),k:componentes(s),z:proy(i,n,m)}))
 return {id,a,f,n,m}
})
assert.equal(L.length,83)
// Máximo en orden para intervalos con extremos no decrecientes.
function casar(items,ws,r){
 let i=0
 return items.map(t=>{
  while(i<ws.length&&ws[i]<t.z-r)i++
  return i<ws.length&&ws[i]<=t.z+r?ws[i++]:null
 })
}
function prueba(elige,codigo=48,lista=L.filter(l=>l.id!=='Cb13'),detalle=true){
 const sitios=[]
 for(const {id,a,f,n,m} of lista){
  const items=a.filter(elige)
  if(!items.length)continue
  const ws=f.flatMap((t,j)=>t.voz.includes(codigo)?[j]:[])
  const hit=[0,1,2].map(r=>casar(items,ws,r).map(w=>w==null?null:f[w].W))
  items.forEach(({G,T,s,z},i)=>sitios.push({id,G,T,s,n,m,centro:f[z].W,
   W:ws.map(w=>f[w].W),aciertos:hit.map(v=>v[i])}))
 }
 const resume=l=>[l.length,...[0,1,2].map(k=>l.filter(t=>t.aciertos[k]!=null).length)]
 return {total:resume(sitios),piezas:Object.fromEntries([...'ABCE'].map(c=>[c,resume(sitios.filter(t=>t.id[0]===c))])),
  ...(detalle?{sitios}:{})}
}
module.exports={L,T,M,O,capa,num,componentes,proy,casar,prueba}
if(require.main===module){
 const exacto=t=>t.s==='522f'
 const tipos={exacto,sinLetra:t=>t.s==='522',sinF:t=>t.x===522&&!t.s.includes('f'),
  otraF:t=>t.x===522&&t.s.includes('f')&&!exacto(t),compuesto:t=>t.k.length>1&&t.k.includes(522),
  dudoso:t=>t.s.includes('522')&&t.k.every(k=>k!==522)}
 const porTipo=Object.fromEntries(Object.entries(tipos).map(([k,p])=>[k,prueba(p)]))
 const centros=O.map(o=>capa(o).flatMap(({id,g,filas:f})=>{
  const l=L.find(t=>t.id===id)
  return l.a.filter(exacto).map(t=>{
   const js=g.flatMap((s,i)=>s.length===1&&s[0]===522?[i+1]:[])
   return {id,G:t.G,n:g.length,candidatos:js}
  })
 }))
 salida('exacto522f',{hash,porTipo,centros})
}

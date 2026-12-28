// B222–223 · node baston/iheSinHakaua.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const pos=(a,f)=>a.flatMap((x,i)=>f(x)?i+1:[])
function medir(e){
 const fuera=e.filter(([,W])=>W.some(w=>w.includes(280))).map(t=>t[0])
 const filas=e.filter(([id])=>!fuera.includes(id)).map(([id,W,G])=>({
  id,ihe:pos(W,w=>w.includes(95)),ika:pos(W,w=>w.includes(169)),ua:pos(W,w=>w.includes(227)),
  solo:pos(W,w=>w.join('.')==='95'),g90:pos(G,g=>g.join('.')==='90'),
  c90:pos(G,g=>g.length>1&&g.includes(90)),g95:pos(G,g=>g.join('.')==='95'),
  c95:pos(G,g=>g.length>1&&g.includes(95)),
  grupos:new Set(G.filter(g=>g.length===1&&g[0]>0&&g[0]!==999).flat())}))
 const voces={}
 for(const [id,W] of e)if(!fuera.includes(id))W.forEach((w,i)=>{
  if(!w.includes(95))return
  const k=w.join('.')
  ;(voces[k]??=[]).push([id,i+1])
 })
 const porObjeto={}
 for(const a of ['ABCE','A','B','C','E','BCE']){
  const t=filas.filter(f=>a.includes(f.id[0]))
  const suma=(x,k)=>x.flatMap(f=>f[k]).length
  porObjeto[a]={lineas:t.length,conIhe:t.filter(f=>f.ihe.length).length,segmentos:suma(t,'ihe'),solos:suma(t,'solo'),conIka:t.filter(f=>f.ika.length).length,
   grupos:Object.fromEntries(['g90','c90','g95','c95'].map(k=>{
    const f=t.filter(z=>z[k].length)
    return [k,{lineas:f.length,n:suma(f,k),ihe:f.filter(u=>u.ihe.length).length,ika:f.filter(u=>u.ika.length).length}]
   }))}
 }
 const comparar=[...new Set(filas.flatMap(f=>[...f.grupos]))].map(n=>{
  const t=filas.filter(f=>f.grupos.has(n)),k=t.filter(f=>f.ihe.length)
  return {n,total:t.length,apoyo:k.length,sinA:t.filter(f=>!f.id.startsWith('A')).length,apoyoSinA:k.filter(f=>!f.id.startsWith('A')).length}
 })
 const plenos=comparar.filter(x=>x.total>=5&&x.sinA>=3&&x.total===x.apoyo)
 const puestos=[],dibujos=[],textos=[]
 for(const [id,W,G] of e){
  if(fuera.includes(id))continue
  const m=pos(W,w=>w.includes(95))
  for(const g of pos(G,g=>['11','29','90'].includes(g.join('.')))){
   const coste=m.map(w=>{
    const previo=w-g,despues=W.length-w-(G.length-g)
    const minimo=(h,n)=>Math.max(n-h,h-3*n,0)
    return {w,previo,despues,sinCubrir:minimo(w-1,g-1)+minimo(W.length-w,G.length-g)}
   })
   puestos.push({id,g,n:G[g-1][0],largoG:G.length,largoW:W.length,coste})
  }
  for(let k=0;k+4<G.length;k++)if(['755','600',null,'22.600','60'].every((n,i)=>!n||G[k+i].join('.')===n))dibujos.push({id,g:k+3,centro:G[k+2]})
  for(let k=0;k+5<W.length;k++)if([108,40,null,176,40,209].every((n,i)=>!n||W[k+i].includes(n)))textos.push({id,w:k+3,centro:W[k+2]})
 }
 return {plenos,puestos,dibujos,textos,fuera,porObjeto,voces,comparar,filas:filas.map(({grupos,...resto})=>resto)}
}
salida('iheSinHakaua',{hashM,matrices:O.map(medir)})

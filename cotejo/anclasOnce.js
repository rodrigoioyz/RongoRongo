'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const objetivos=[1,11,13,110,200],piezas=[...'ABCE'],ok=a=>a&&a.length&&!a.includes(0)&&!a.includes(999)
const ids=(l,p)=>l.flatMap((t,i)=>p(t)?[i]:[])
function entrenar(m){
 const signos=new Map(),palabras=new Map()
 function registrar(tab,i,k){
  if(!tab.has(k))tab.set(k,new Array(m.length).fill(0))
  tab.get(k)[i]++
 }
 for(const [i,{g,filas}]of m.entries()){
  for(const a of g)if(ok(a))for(const x of new Set(a))if(!objetivos.includes(x))registrar(signos,i,x)
  for(const {voz} of filas)for(const w of new Set(voz))if(w!==3&&w!==6)registrar(palabras,i,w)
 }
 const socios=[]
 for(const [x,v] of signos){
  if(v.filter(n=>n>0).length<8)continue
  let mejor=0,ws=[]
  for(const [w,u]of palabras){
   let num=0,den=0
   for(let i=0;i<m.length;i++){num+=2*Math.min(v[i],u[i]);den+=v[i]+u[i]}
   const s=num/den
   if(s>mejor){mejor=s;ws=[w]}else if(s===mejor)ws.push(w)
  }
  if(ws.length===1&&mejor>=.5)socios.push({x,w:ws[0],s:mejor})
 }
 return socios.sort((a,b)=>b.s-a.s)
}
// B435. Se conserva la clave completa (signo, palabra, direccion).
function validar(o){
 const m=capa(o),seleccion=Object.fromEntries(piezas.map(tab=>[tab,entrenar(m.filter(t=>t.id[0]!==tab))]))
 function prueba(corte){
  const casos=[]
  for(const {id,g,filas:f}of m){
   const marcas=[]
   for(const {x:z,w,s} of seleccion[id[0]]){
    if(s<corte)continue
    const G=ids(g,a=>ok(a)&&a.includes(z)),W=ids(f,r=>r.voz.includes(w))
    if(G.length!==W.length)continue
    for(const [k,j]of G.entries())marcas.push({j,i:W[k],z,w})
   }
   const lista=ids(g,a=>a.length===1&&[1,11].includes(a[0])).map(j=>{
    const refs=marcas.flatMap(t=>{
     const d=j-t.j
     if(Math.abs(d)!==1||!f[t.i+d])return []
     const op=f[t.i-d]
     return [{clave:[t.z,t.w,d].join('/'),G:t.j+1,W:f[t.i+d].W,control:op?[op.W,op.voz]:null}]
    })
    return {id,G:j+1,x:g[j][0],refs}
   })
   for(const c of lista){
    const v=[...new Set(c.refs.map(r=>r.W))]
    const motivo=!v.length?'sin':v.length>1?'diferentes':
     lista.some(b=>b!==c&&b.refs.some(r=>r.W===v[0]))?'compartida':'ok'
    if(motivo!=='ok'){casos.push({...c,motivo});continue}
    const voz=f.find(t=>t.W===v[0]).voz
    casos.push({...c,motivo,W:v[0],voz,h:voz.includes(6),exacta:voz.join('.')==='3.6'})
   }
  }
  const validos=casos.filter(c=>c.motivo==='ok')
  const claves=[...new Set(validos.flatMap(c=>c.refs.map(r=>r.clave)))]
  function contar(l){
   return [1,11].map(x=>{
    const q=l.filter(c=>c.x===x),p=q.filter(c=>c.motivo==='ok')
    return {x,n:q.length,sin:q.filter(c=>c.motivo==='sin').length,conflicto:q.filter(c=>['diferentes','compartida'].includes(c.motivo)).length,ubicados:p.length,h:p.filter(c=>c.h).length,exacta:p.filter(c=>c.exacta).length}
   })
  }
  const porClave=claves.flatMap(clave=>{
   const b=validos.filter(c=>c.refs.some(r=>r.clave===clave))
   if(![1,11].every(x=>b.some(c=>c.x===x)))return []
   return [{clave,cuenta:contar(b),sitios:b.map(c=>[c.id,c.G,c.x,c.W,c.voz,c.refs.find(r=>r.clave===clave).control])}]
  })
  const pares=validos.filter(c=>c.refs.some(r=>porClave.some(k=>r.clave===k.clave)))
  return {corte,cuenta:contar(casos),comparten:contar(pares),porClave,casos:corte===.6?casos:undefined}
 }
 return {seleccion,pruebas:[.6,.5,.7].map(prueba)}
}
salida('anclasOnce',{hash,datos:O.map(validar)})

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const objetivos=[1,13,110,200],piezas=[...'ABCE'],ok=a=>a&&a.length&&!a.includes(0)&&!a.includes(999)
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
function medir(m,seleccion,umbral,x){
 const sitios=[]
 for(const {id,g,filas:f} of m){
  const lugares=ids(g,a=>ok(a)&&a.includes(x)&&(x!==1||a.length===1))
  const marcas=[]
  for(const {x:z,w,s} of seleccion[id[0]]){
   if(s<umbral)continue
   const G=ids(g,a=>ok(a)&&a.includes(z)),W=ids(f,r=>r.voz.includes(w))
   if(G.length!==W.length)continue
   for(const [k,j]of G.entries())marcas.push({j,i:W[k],z,w})
  }
  const casos=lugares.map(j=>{
   const refs=marcas.flatMap(t=>{
    const d=j-t.j
    if(Math.abs(d)!==1||!f[t.i+d])return []
    return [{x:t.z,w:t.w,G:t.j+1,W:f[t.i+d].W,op:f[t.i-d]?.W??null}]
   })
   return {id,G:j+1,a:g[j].join('.'),refs}
  })
  for(const c of casos){
   const v=[...new Set(c.refs.map(r=>r.W))]
   const motivo=v.length===0?'sin':v.length>1?'diferentes':
    casos.some(b=>b!==c&&b.refs.some(r=>r.W===v[0]))?'compartida':'ok'
   if(motivo!=='ok'){sitios.push({...c,motivo});continue}
   const voz=f.find(t=>t.W===v[0]).voz,op=[...new Set(c.refs.map(r=>r.op).filter(w=>w!==null))]
   const opuesto=op.length?op.filter(w=>f.find(t=>t.W===w).voz.includes(6)).length/op.length:null
   sitios.push({...c,motivo,W:v[0],voz:voz.join('.'),h:voz.includes(6),exacta:voz.join('.')==='3.6',opuesto})
  }
 }
 function cuenta(l){
  const r=l.filter(t=>t.motivo==='ok'),v=r.filter(t=>t.opuesto!==null)
  return {n:l.length,sin:l.filter(t=>t.motivo==='sin').length,conflictos:l.filter(t=>['diferentes','compartida'].includes(t.motivo)).length,
   previstos:r.length,h:r.filter(t=>t.h).length,exacta:r.filter(t=>t.exacta).length,
   pares:v.length,correctos:v.filter(t=>t.h).length,opuestos:v.reduce((a,b)=>a+b.opuesto,0)}
 }
 return {x,umbral,total:cuenta(sitios),piezas:umbral===.6?Object.fromEntries(piezas.map(k=>[k,cuenta(sitios.filter(t=>t.id[0]===k))])):undefined,
 sitios:umbral===.6?sitios.filter(t=>t.motivo!=='sin'):undefined}
}
function validar(o){
 const m=capa(o),seleccion=Object.fromEntries(piezas.map(tab=>[tab,entrenar(m.filter(t=>t.id[0]!==tab))]))
 const sinManuales=Object.fromEntries(piezas.map(t=>[t,seleccion[t].filter(r=>![2,7,380].includes(r.x))]))
 const adicional=medir(m,sinManuales,.6,1)
 return {seleccion,adicional,resultados:[.5,.6,.7].flatMap(u=>objetivos.map(x=>medir(m,seleccion,u,x)))}
}
salida('referencias',{hash,datos:O.map(validar)})

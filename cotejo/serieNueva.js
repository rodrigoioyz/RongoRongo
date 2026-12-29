'use strict'
// Los números de voz pertenecen a otro vocabulario que los números gráficos.
const {leer,salida}=require('./base.js')
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const breve=x=>x.replace(/\d+/g,n=>String(+n))
const nums=x=>(x?.match(/\d+/g)||[]).map(Number)
const ok=x=>!!x&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(x)&&nums(x).every(n=>n&&n!==999)
const c=x=>nums(x).join('.')
const T=Object.values(JSON.parse(leer('tablets.json'))).flatMap(Object.entries)
 .map(([l,s])=>[l,s.replace(/\*$/,'').split('-').map(breve)])
const I=leer('I.csv').split('\n').map(l=>l.split(','))
 .map(([l,s])=>['I'+Number(l.slice(2)),s.split('-').map(breve)])
const capas=[T.concat(I),...M.map(m=>m.map(([l,g])=>[l,g.map(a=>a.join('.'))]))]
function grafia(m){
 const centros=[],uniones=[],series=[],bases=[1,13,27,110,200]
 let ternas=0,seis=0
 for(const [l,g] of m)for(let i=0;i<g.length-2;i++){
  const t=g.slice(i,i+3)
  if(!t.every(ok))continue
  ternas++
  const [a,b,d]=t.map(c)
  if(bases.includes(+b))centros.push({p:l+'#'+(i+2),t,antes:g[i-1]??null,despues:g[i+3]??null})
  if(d===a+'.'+b)uniones.push({p:l+'#'+(i+1),t})
  const r=g.slice(i,i+6)
  if(r.length!==6||!r.every(ok))continue
  seis++
  // X A X A.Y B X, sin prefijar los números, la longitud de Y ni la de X.
  if(a===d&&a===c(r[5])&&c(r[3]).startsWith(b+'.')){
   const y=c(r[3]).slice(b.length+1)
   series.push({p:l+'#'+(i+1),r,x:a,y,letras:r[0]===r[2]&&r[0]===r[5]&&r[3].startsWith(r[1]+'.')})
  }
 }
 const iz=centros.filter(z=>c(z.t[1])==='1')
 const comparaciones=bases.slice(1).map(x=>{
  const der=centros.filter(z=>+c(z.t[1])===x)
  const pares=iz.flatMap(a=>der.flatMap(b=>{
   if(![0,2].every(j=>c(a.t[j])===c(b.t[j])))return []
   return [{a,b,literal:[0,2].every(j=>a.t[j]===b.t[j])}]
  }))
  return {x,n:der.length,pares}
 })
 return {lineas:m.length,ternas,seis,n001:iz.length,comparaciones,uniones,series}
}
function voz(o){
 const m=capa(o),contraste97=[],resultados=[]
 for(const {id,g,filas:f} of m){
  const G97=g.flatMap((a,j)=>a.includes(97)?[j+1]:[])
  const W362=f.filter(t=>t.voz.includes(362)).map(t=>t.W)
  if(G97.length||W362.length)contraste97.push({id,G97,W362})
 }
 for(const pieza of ['C','E']){
  const anclas=[],desiguales=[]
  for(const {id,g,filas:f} of m.filter(l=>l.id.startsWith(pieza))){
   const G=g.flatMap((a,j)=>a.join('.')==='380.1'?[j]:[])
   if(!G.length)continue
   const W=f.flatMap((t,j)=>t.voz.some(v=>v===635||v===241)?[j]:[])
   if(G.length!==W.length){desiguales.push({id,G:G.length,W:W.length});continue}
   // El número de anclas y su orden se determinan sin consultar la palabra henua.
   for(const [k,j] of G.entries()){
    const w=W[k],a=g[j-1],b=f[w-1]?.voz,d=f[w+1]?.voz
    const elegible=!!(a&&b&&a.every(z=>z&&z!==999))
    anclas.push({id,G:j+1,W:f[w].W,previo:a??null,elegible,
     clase:!elegible?'excluir':!a.includes(1)?'sin001':a.length===1?'simple':'compuesto',
     voz:[b,f[w].voz,d],antes:!!b?.includes(6),teAntes:b?.join('.')==='3.6',
     mismo:f[w].voz.includes(6),siguiente:!!d?.includes(6)})
   }
  }
  const cuenta=['todas','simple','compuesto','sin001','excluir'].map(clase=>{
   const l=anclas.filter(t=>clase==='todas'||t.clase===clase)
   return {clase,n:l.length,antes:l.filter(t=>t.antes).length,teAntes:l.filter(t=>t.teAntes).length,
    desde:l.filter(t=>t.mismo||t.siguiente).length,
    ambos:l.filter(t=>t.antes&&(t.mismo||t.siguiente)).length}
  })
  resultados.push({pieza,anclas,desiguales,cuenta})
 }
 return {contraste97,resultados}
}

// Todas las correspondencias monótonas de tamaño máximo, sin consultar henua.
function elegir(xs,n){
 if(!n)return [[]]
 if(xs.length<n)return []
 return elegir(xs.slice(1),n-1).map(t=>[xs[0],...t]).concat(elegir(xs.slice(1),n))
}
function sensibilidad(o){
 const completo=capa(o)
 const tablas=[]
 for(const {id,g,filas:f} of completo.filter(r=>'CE'.includes(r.id[0]))){
  const G=g.flatMap((a,j)=>a.join('.')==='380.1'?[j]:[])
  if(!G.length)continue
  const W=f.flatMap((t,j)=>t.voz.some(v=>v===635||v===241)?[j]:[])
  for(const quitar of id[0]==='C'?[0,1]:[0]){
   const n=Math.min(G.length,W.length)-quitar
   const opciones=[]
   for(const gs of elegir(G,n))for(const ws of elegir(W,n)){
    const o={con:0,conAntes:0,sin:0,sinAntes:0,desde:0,coste:0,sinBordes:0}
    let d=0
    for(const [k,j] of gs.entries()){
     const w=ws[k],a=g[j-1],b=f[w-1]?.voz
     const salto=(w-j)-d
     o.coste+=Math.abs(salto)
     if(k)o.sinBordes+=Math.abs(salto)
     d=w-j
     o.desde+=+(f[w].voz.includes(6)||!!f[w+1]?.voz.includes(6))
     if(!a||!b||a.includes(0)||a.includes(999))continue
     const clave=a.includes(1)?'con':'sin'
     o[clave]++
     o[clave+'Antes']+=+b.includes(6)
    }
    o.coste+=Math.abs(f.length-g.length-d)
    o.omiteG=G.filter(t=>!gs.includes(t)).map(t=>t+1)
    o.omiteW=W.filter(t=>!ws.includes(t)).map(t=>f[t].W)
    opciones.push(o)
   }
   tablas.push({id,quitar,n,opciones})
  }
 }
 const combinar=(filas,criterio)=>{
  let total=[{con:0,conAntes:0,sin:0,sinAntes:0,desde:0}]
  for(const r of filas){
   const p=criterio?r.opciones.filter(x=>x[criterio]===Math.min(...r.opciones.map(y=>y[criterio]))):r.opciones
   total=total.flatMap(t=>p.map(l=>Object.fromEntries(Object.entries(t).map(([k,v])=>[k,v+l[k]]))))
  }
  return {criterio:criterio||'todas',n:total.length,rango:Object.fromEntries(Object.keys(total[0]).map(k=>[k,[Math.min(...total.map(t=>t[k])),Math.max(...total.map(t=>t[k]))]]))}
 }
 const tablaE=tablas.filter(t=>t.id[0]==='E')
 const E=[null,'coste','sinBordes'].map(k=>combinar(tablaE,k))
 const C=tablas.filter(t=>t.id[0]==='C'&&t.quitar===1).map(linea=>{
  const elegidas=tablas.filter(t=>t.id[0]==='C'&&t.quitar===+(t.id===linea.id))
  return {id:linea.id,pruebas:[null,'coste','sinBordes'].map(k=>combinar(elegidas,k))}
 })
 return {E,C,tablas}
}
salida('serieNueva',{hash,graficas:capas.map(grafia),oral:O.map(voz),sensibilidad:O.map(sensibilidad)})

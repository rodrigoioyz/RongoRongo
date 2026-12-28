// B276–B278 · node baston/enlace078.js I.csv tablets.json [--verificar]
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

const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])

const I=Object.fromEntries(csv.split('\n').map(l=>{let [k,s]=l.split(',');return [+k.slice(2),s.split('-')]}))
const T=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const bar=s=>/^999[ht]?$/.test(s)
const ini=s=>ok(s)&&nums(s).length>=2&&nums(s).at(-1)===76
const possible=s=>/\d{3}.*076/.test(s)
const clean=s=>nums(s).join('.')
const iu=()=>Object.entries(I).flatMap(([k,g])=>g.map((s,i)=>({l:+k,k:i+1,s,g,i})))

const B=require('./conciliarBarras.json')
const orden=[11,10,9,8,7,6,5,4,3,2,1,14,13,12]
const mline=(e,l)=>'Ia'+(e?String(orden.indexOf(+l)+1):String(l).padStart(2,'0'))
const triple=s=>clean(s)==='21.90.76'&&ok(s)
const barras=(l,modo='comun')=>{
 const f=B.coincidencias.filter(r=>r.id==='I'+l).map(r=>r.pos)
 const extra=modo==='csv'&&l===10?[114]:modo==='impreso'&&l===7?[112]:modo==='impreso'&&l===8?[80]:[]
 return [...f,...extra].sort((a,b)=>a-b)
}
const tok=(l,modo='comun')=>{
 const b=barras(l,modo)
 return I[l].flatMap((s,j)=>{
  const k=j+1
  if(!b.includes(k))return [{s:bar(s)?'000!':s,k}]
  const a=[{s:'/',k}]
  if(s.startsWith('999.'))a.push({s:s.slice(4),k})
  return a
 })
}


function cortes(){
 let v=[]
 for(const {l,k,g,i,s} of iu()){
  if(!['071','087','071.078','087.078'].includes(s))continue
  const a=g[i-1],b=g[i+1]
  if(!ini(a)&&!ini(a?.replace(/\?$/,'')))continue
  const fin=barras(l).includes(k+1)?'barra':ini(b)?'inicio':ok(b)?'otro':'incierto'
  v.push({l,k,a,s,b,fin,firme:ini(a)})
 }
 return v
}
const Icasos=cortes()
const cuenta=Object.fromEntries(['071','087','071.078','087.078'].map(c=>{
 const casos=Icasos.filter(t=>t.s===c&&t.firme)
 return [c,['inicio','barra','otro','incierto'].map(v=>casos.filter(t=>t.fin===v).length)]
}))
const emparejar=(G,p)=>G.flatMap((g,i)=>p(g)?[i]:[])
function marca(g){
 const a=g.flatMap((grupo,i)=>grupo.map(n=>({n,k:i+1})))
 return a.flatMap(({n,k},i)=>n===78&&a.slice(Math.max(0,i-3),i+2).map(t=>t.n).join()==='41,670,8,78,711'?
  [{k,g:g[k-1],estrella:a[i-1].k,pez:a[i+1].k}]:[])
}
function serie(o){
 let otros=[],cierres=[]
 for(const [id,W,G] of o){
  const inicios=emparejar(W,w=>w.includes(91)),peces=emparejar(W,w=>w.includes(169))
  const Q=marca(G)
  if(!Q.length){
   for(const i of peces)otros.push({id,w:i+1,cod:W[i],con711:G.some(g=>g.includes(711)),con078:G.some(g=>g.includes(78))})
   continue
  }
  assert.equal(Q.length,inicios.length)
  assert.equal(Q.length,peces.length)
  for(const [j,signo]of Q.entries()){
   const a=inicios[j],b=peces[j]
   assert(a<b&&(!j||peces[j-1]<a))
   const tramo=W.slice(a,b+1).flat(),centro=tramo.slice(tramo.indexOf(91)+1,tramo.indexOf(169))
   cierres.push({id,signo,fuego:a+1,pez:b+1,salto:b-a,centro,segmento:W[b],
    candidato:centro.filter(n=>[98,13,36,15,9].includes(n))})
  }
 }
 const cerca=(v,x)=>v.filter(t=>t.cod.some((n,i)=>n===169&&x.every((c,j)=>t.cod[i-x.length+j]===c)))
 const fuera=[ [3],[2,3],[13,3],[33,3],[36],[33,36],[15] ].map(x=>[x,cerca(otros,x).length,cerca(otros.filter(t=>!t.con078),x).length])
 const sin=otros.filter(t=>!t.con078)
 const sinCon=sin.filter(t=>t.con711)
 const comunes=[...new Set(cierres[0].centro)].filter(n=>cierres.every(t=>t.centro.includes(n)))
 const controles=[sin,sinCon].map(t=>({total:t.length,te:cerca(t,[3]).length,koTo:cerca(t,[33,36]).map(v=>[v.id,v.w])}))
 return {cierres,otros,fuera,comunes,controles}
}
const oral=O.map(serie)
const testigos=M.map(m=>m.flatMap(([id,G])=>G.flatMap((g,j)=>g.join()==='78'&&G[j+1]?.join()==='306'?[{id,k:j+1,a:G[j-1]}]:[])))
salida('enlace078',{hashM,firmas,Icasos,cuenta,oral,testigos})

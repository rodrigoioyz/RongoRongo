// B271–B272 · node baston/anclasKeiti.js I.csv tablets.json [--verificar]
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


const pos=(x,f)=>x.flatMap((g,i)=>f(g)?[i+1]:[])
const elegir=(a,n)=>!n?[[]]:a.length<n?[]:a.flatMap((k,i)=>elegir(a.slice(i+1),n-1).map(b=>[k,...b]))
function contar([id,W,G],duda){
 const escritos=pos(G,g=>g.join()==='380,1'||duda&&g.join()==='0,1')
 const boca=pos(W,w=>w.includes(635))
 const p=pos(G,g=>g.join()==='88')
 assert.equal(p.length,1)
 const objetivo=p[0]+1
 assert(escritos.includes(objetivo))
 const pruebas=[0,1].map(perdida=>{
  const n=Math.min(escritos.length,boca.length)-perdida
  const rec=[]
  for(let A of elegir(escritos,n))for(let B of elegir(boca,n)){
   const i=A.indexOf(objetivo)
   const w=i<0?null:B[i]
   // Coste basado en intervalos y bordes sin leer los nombres de los segmentos.
   const f=[0,...A,G.length+1],b=[0,...B,W.length+1]
   const coste=f.slice(1).reduce((c,x,j)=>c+Math.abs((x-f[j])-(b[j+1]-b[j])),0)
   const interior=coste-Math.abs(A[0]-B[0])-Math.abs(G.length-A.at(-1)-W.length+B.at(-1))
   rec.push({A,B,w,coste,interior})
  }
  const min=Math.min(...rec.map(t=>t.coste))
  function cuenta(a){
   const r={}
   for(let {w} of a)r[w??'sin']=(r[w??'sin']||0)+1
   return r
  }
  const sinBordes=Math.min(...rec.map(t=>t.interior))
  return {perdida,n,sinBordes,mejoresSinBordes:cuenta(rec.filter(t=>t.interior===sinBordes)),cuenta:cuenta(rec),min,mejores:cuenta(rec.filter(t=>t.coste===min)),rec}
 })
 const vecindad=boca.map(w=>({w,antes2:W[w-3],anterior:W[w-2],segmento:W[w-1],sigue:W[w]??null}))
 return {id,duda,objetivo,escritos,boca,vecindad,pruebas}
}
const casos=O.map(o=>o.filter(t=>/^Ev[45]$/.test(t[0])).flatMap(t=>[false,true].map(d=>contar(t,d))))
const controles=O[0].flatMap(([id,W])=>W.flatMap((w,i)=>w.includes(635)?[{id,w:i+1,antes:W[i-1]??null,tras:W[i+1]??null}]:[]))
const previas=[46,632,13,36].map(n=>[n,controles.filter(t=>t.antes?.includes(n)).map(t=>[t.id,t.w])])
const finales=O.map(o=>o.flatMap(([id,W,G])=>G.at(-1).includes(88)||W.at(-1).includes(46)?[{id,g:G.at(-1),w:W.at(-1)}]:[]))
salida('anclasKeiti',{hashM,firmas,casos,controles,previas,finales})

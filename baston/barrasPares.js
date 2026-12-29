// B248–B249 · node baston/barrasPares.js I.csv tablets.json [--verificar]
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
function entradas(modo,amplio){
 const inicio=s=>amplio?(ok(s)&&nums(s).slice(1).includes(76)):ini(s)
 const out=[]
 for(let l=1;l<=14;l++){
  const A=tok(l,modo)
  for(let [i,{s,k}] of A.entries()){
   if(!inicio(s))continue
   const previo=A[i-1]?.s,barra=previo==='/'?true:ok(previo)?false:null
   let j=i+1
   while(j<A.length&&ok(A[j].s)&&!inicio(A[j].s))j++
   const fin=A[j]?.s??null
   const sec=A.slice(i,j).map(x=>x.s)
   const cerrado=fin==='/'||inicio(fin)
   out.push({l,k,s,barra,previo,sec,fin,cerrado,prox:A[j]?.k??null})
  }
 }
 return out
}

// Cada bloque condiciona el número de entradas iniciales. No se sortean parejas aisladas.
function exacta(bloques,objetivo){
 let dist=new Map([[0,1]]),observado=0
 for(const grupo of bloques){
  const A=objetivo==='y'?grupo:grupo.filter(t=>t.cerrado)
  const n=A.filter(t=>t.barra).length
  if(!n||n===A.length)continue
  function valor(b){
   let z=0
   if(objetivo==='y'){
    for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)if(b[i]===b[j]&&A[i].y===A[j].y)z++
   }else for(let i=0;i<b.length;i++)if(b[i]&&A[i].sec.length===3)z++
   return z
  }
  observado+=valor(A.map(t=>t.barra))
  const parc=new Map()
  function rec(b,f){
   if(f<0||f>A.length-b.length)return
   if(b.length===A.length){const z=valor(b);parc.set(z,(parc.get(z)||0)+1);return}
   rec([...b,true],f-1);rec([...b,false],f)
  }
  rec([],n)
  const nueva=new Map()
  for(const [x,c] of dist)for(const [y,d] of parc)nueva.set(x+y,(nueva.get(x+y)||0)+c*d)
  dist=nueva
 }
 const total=[...dist.values()].reduce((s,x)=>s+x,0)
 assert(Number.isSafeInteger(total))
 const cola=[...dist].reduce((s,[x,c])=>s+(x>=observado?c:0),0)
 const media=[...dist].reduce((s,[x,c])=>s+x*c,0)/total
 return {observado,media,total,cola,proporcion:cola/total,dist:Object.fromEntries(dist)}
}
function resumen(F){
 const pares=n=>n*(n-1)/2
 let bloques=0,casos=0,ig=0,di=0,gig=0,gdi=0,esp=0
 const detalle=[]
 const longitud={bloques:0,barra:[],interior:[],pares:0,suma:0,tres:0,efecto:0}
 for(const datos of Object.values(F)){
  const a=datos.filter(x=>x.barra),b=datos.filter(x=>!x.barra)
  if(!a.length||!b.length)continue
  bloques++;casos+=datos.length
  const iguales=pares(a.length)+pares(b.length),diferentes=a.length*b.length
  let ii=0,dd=0
  for(let i=0;i<datos.length;i++)for(let j=i+1;j<datos.length;j++){
   const x=datos[i],y=datos[j]
   if(x.y===y.y){if(x.barra===y.barra)ii++;else dd++}
  }
  ig+=iguales;di+=diferentes;gig+=ii;gdi+=dd
  const e=(ii+dd)*iguales/pares(datos.length)
  esp+=e
  const A=a.filter(x=>x.cerrado).map(x=>x.sec.length)
  const B=b.filter(x=>x.cerrado).map(x=>x.sec.length)
  if(A.length&&B.length){
   longitud.bloques++
   longitud.barra.push(...A);longitud.interior.push(...B)
   let neto=0
   for(const x of A)for(const y of B){
    longitud.pares++;longitud.suma+=x-y;neto+=x-y
    longitud.tres+=Number(x===3)-Number(y===3)
   }
   longitud.efecto+=neto/A.length/B.length
  }
  detalle.push({datos,iguales,diferentes,ii,dd,e,A,B})
 }
 const grupos=detalle.map(x=>x.datos)
 const identidad=exacta(grupos,'y'),tres=exacta(grupos,'tres')
 assert(Math.abs(identidad.media-esp)<1e-7)
 return {bloques,casos,ig,di,gig,gdi,esp,longitud,detalle,identidad,tres}
}
function ensayo(modo,amplio,letras){
 const E=entradas(modo,amplio),F={},omitidos={triple:0,previo:0,sinY:0}
 const clave=s=>letras?s:clean(s)
 for(const r of E){
  if(triple(r.s)){omitidos.triple++;continue}
  if(r.barra===null){omitidos.previo++;continue}
  if(r.sec.length<2){omitidos.sinY++;continue}
  ;(F[r.l+'#'+clave(r.s)]??=[]).push({...r,y:clave(r.sec[1])})
 }
 const t=resumen(F)
 const sinI456=resumen(Object.fromEntries(Object.entries(F).filter(([k])=>!/^([456])#/.test(k))))
 delete sinI456.detalle
 return {modo,amplio,letras,total:E.length,omitidos,...t,sinI456}
}
function control(criterio){
 const F={}
 for(const r of entradas('comun',false)){
  if(r.barra===null||!r.cerrado||triple(r.s))continue
  if(criterio!=='uno'&&r.sec.length<2)continue
  if(criterio==='sin90'&&nums(r.s).includes(90))continue
  if(criterio==='sinBarraFinal'&&r.fin==='/')continue
  if(criterio==='solo90'&&clean(r.s)!=='90.76')continue
  if(criterio==='sin076Suelto'&&r.sec.slice(1).some(s=>nums(s).includes(76)))continue
  ;(F[r.l+'#'+r.s]??=[]).push({...r,y:r.sec[1]??null})
 }
 const {bloques,longitud,tres}=resumen(F)
 return {criterio,bloques,longitud,tres}
}
const sensibilidad=['uno','sin90','sinBarraFinal','solo90','sin076Suelto'].map(control)
const salidas=['comun','impreso','csv'].flatMap(m=>[false,true].flatMap(a=>[true,false].map(l=>ensayo(m,a,l))))
salida('barrasPares',{hashM,firmas,salidas,sensibilidad})
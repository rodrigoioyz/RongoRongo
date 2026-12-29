// B250 · node baston/cruce755.js I.csv tablets.json [--verificar]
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
function mapa(modo,amplio,literal,inicial){
 const e=entradas(modo,amplio)
 const pares=[]
 for(let j=0;j+1<e.length;j++){
  const a=e[j],b=e[j+1]
  if(a.l!==b.l||a.prox!==b.k||!a.cerrado||a.fin==='/'||a.s!==a.sec[0]||b.barra!==false)continue
  if(inicial&&a.barra!==true)continue
  const x=literal?a.s:clean(a.s),y=literal?b.s:clean(b.s)
  if(x===y)continue
  pares.push({l:a.l,k:a.k,h:b.k,x,y,primero:a.sec,segundo:b.sec,fin:b.fin,completo:b.cerrado})
 }
 const opuestos=[]
 for(let i=0;i<pares.length;i++)for(let j=i+1;j<pares.length;j++){
  const p=pares[i],q=pares[j]
  if(p.x===q.y&&p.y===q.x)opuestos.push([p,q])
 }
 return {modo,amplio,literal,inicial,n:pares.length,completos:pares.filter(x=>x.completo).length,opuestos,interes:pares.filter(p=>p.primero[0]==='755.076.075'||p.segundo[0]==='755.076.075'||triple(p.primero[0])||triple(p.segundo[0]))}
}
const registros=['comun','impreso','csv'].flatMap(m=>[true,false].flatMap(a=>[true,false].flatMap(l=>[true,false].map(i=>mapa(m,a,l,i)))))
const indices=M.map(m=>m.flatMap(([id,g])=>g.flatMap((a,i)=>a.join('.')==='755.76.75'?[[id,i+1,g.slice(Math.max(0,i-3),i+6)]]:[])))
salida('cruce755',{hashM,firmas,registros,indices})
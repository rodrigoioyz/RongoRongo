// B258–B259 · node baston/cierres087.js I.csv tablets.json [--verificar]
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

function estudiar(modo,amplio){
 const F=orden.flatMap(l=>{
  const g=tok(l,modo)
  const x=s=>amplio?ok(s)&&nums(s).slice(1).includes(76):ini(s)
  return g.flatMap(({s,k},i)=>{
   if(s!=='090.076'&&!triple(s))return []
   const y=g[i+1]?.s,z=g[i+2]?.s
   const derecho=ok(y)&&!x(y)&&y!=='076'
   const cierra=derecho&&ok(z)&&!x(z)&&z!=='076'&&g[i+3]?.s==='/'
   return [{l,k,s,y,z,derecho,cierra,circulo:triple(s)}]
  })
 })
 const cierres=F.filter(t=>t.cierra&&!t.circulo)
 const posiciones=F.filter(t=>t.derecho).map(t=>{
  function ficha(obj){
   return obj?{l:obj.l,k:obj.k,y:obj.y,z:obj.z,acierto:obj.y===t.y}:null
  }
  const otros=cierres.filter(u=>u.l!==t.l)
  const sig=otros.filter(u=>orden.indexOf(u.l)>orden.indexOf(t.l))
  const ant=otros.filter(u=>orden.indexOf(u.l)<orden.indexOf(t.l))
  return {...t,siguiente:ficha(sig[0]),anterior:ficha(ant.at(-1)),
   siguienteUltimo:ficha(sig.filter(q=>q.l===sig[0]?.l).at(-1)),
   enCualquiera:otros.filter(u=>u.y===t.y).map(ficha)}
 })
 const resumen=[]
 for(const circulo of [true,false])for(const clave of ['siguiente','anterior','siguienteUltimo','enCualquiera']){
  const r=posiciones.filter(t=>t.circulo===circulo)
  const v=r.filter(t=>clave==='enCualquiera'?cierres.some(q=>q.l!==t.l):!!t[clave])
  const a=v.filter(t=>clave==='enCualquiera'?t[clave].length>0:t[clave].acierto)
  const usados=new Set(a.flatMap(t=>(clave==='enCualquiera'?t[clave]:[t[clave]]).map(q=>q.l+'#'+q.k)))
  resumen.push({circulo,clave,n:r.length,aptos:v.length,aciertos:a.length,usados:[...usados]})
 }
 return {modo,amplio,cierres,posiciones,resumen}
}
const datos=['comun','csv','impreso'].flatMap(m=>[false,true].map(a=>estudiar(m,a)))
salida('cierres087',{hashM,firmas,datos})
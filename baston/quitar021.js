// B241–B242 · node baston/quitar021.js I.csv tablets.json [--verificar]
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

const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))
function prueba(m,letras){
 const clave=s=>ok(s)?(letras?s:clean(s)):null
 const casos=[],indice={}
 for(const [id,G] of m)for(let [i,s] of G.entries()){
  const g=clave(s)
  if(!g)continue
  const r={id,k:i+1,g,vecinos:[-2,-1,1,2].map(d=>clave(G[i+d]))}
  ;(indice[g]??=[]).push(r)
  if(nums(g).length<2||!nums(g).includes(21))continue
  const opciones=[]
  for(let [j,z] of g.split(/[.:]/).entries()){
   if(+z.match(/^\d+/)[0]!==21)continue
   const token=g.split(/([.:])/)
   token.splice(j===0?0:2*j-1,2)
   const sin=token.join('')
   opciones.push({j,sin})
  }
  casos.push({...r,original:s,opciones})
 }
 for(const r of casos)for(const u of r.opciones){
  const otros=indice[u.sin]??[]
  u.disponibles=otros.length
  const pares=otros.map(x=>{
   const ig=r.vecinos.map((v,j)=>v!==null&&x.vecinos[j]===v)
   return {...x,iz:ig[1]?1+Number(ig[0]):0,de:ig[2]?1+Number(ig[3]):0}
  })
  u.pares=pares.filter(p=>p.iz||p.de)
 }
 const uni=casos.flatMap(r=>r.opciones.flatMap(u=>u.pares.map(p=>[r.id,r.k,r.g,p.id,p.k,p.g,p.iz,p.de])))
 const filtrados=casos.filter(r=>r.opciones.some(u=>u.disponibles))
 const triple=casos.filter(r=>['21.90.76','90.21.76'].includes(clean(r.g)))
 const dos=uni.filter(x=>x[6]&&x[7])
 return {letras,n:casos.length,conBase:filtrados.length,unaCoincidencia:uni.length,dos,casos,locales:triple.map(r=>[r.id,r.k,r.g,r.opciones[0].disponibles,r.opciones[0].pares.length])}
}
salida('quitar021',{hashM,firmas,letras:prueba(literal,true),bases:prueba(literal,false),matrices:numericas.map(m=>prueba(m,false))})

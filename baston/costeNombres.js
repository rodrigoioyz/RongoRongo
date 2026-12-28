// B307–B309 · node baston/costeNombres.js I.csv tablets.json [--verificar]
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

// El modelo se limita a las ventanas de B292 con inventarios disjuntos a los dos lados.
const d=require('./dosProgenitores.json')
assert.deepEqual(firmas,d.firmas)
const claves=['V13','13','V1','87']
const variantes={'3:30':'V13','5:7':'V13','5:115':'V13','6:65':'V13','13:48':'13'}
const filas=d.filas.map(t=>({...t,forma:t.centro==='013'?variantes[t.id]:t.centro==='087'?'87':'V1'}))
assert(filas.every(t=>claves.includes(t.forma)))
assert(!filas.some(t=>filas.some(u=>u.z===t.x)))
const reglas=Array.from({length:16},(_,i)=>claves.map((_,j)=>i&(1<<j)?'M':'P').join(''))
const sin76=filas.filter(t=>t.z!=='076')
function calcular(a,rol,izq){
 const padres={},hijos={}
 for(const t of a){
  const p=izq?t.x:t.z,h=izq?t.z:t.x,r=rol(t)
  ;((padres[p]??={})[r]??=[]).push(t.id)
  ;((hijos[h]??={M:new Set(),P:new Set()})[r]).add(p)
 }
 // Un mismo progenitor puede tener varios hijos. Una grafía de niño
 // requiere al menos tantos referentes como el máximo de madres y padres.
 const partes=Object.entries(padres).map(([s,R])=>[s,Object.keys(R).length])
 const partesH=Object.entries(hijos).map(([s,R])=>[s,Math.max(R.M.size,R.P.size)])
 const fuente=Object.fromEntries([...partes,...partesH].filter(([,n])=>n>1))
 const extra=Object.values(fuente).reduce((n,x)=>n+x-1,0)
 return {extra,fuente}
}
function opciones(a,izq){
 const tabla=reglas.map(regla=>({regla,...calcular(a,t=>regla[claves.indexOf(t.forma)],izq)}))
 const fijan=tabla.filter(t=>t.extra===0).map(t=>t.regla)
 const predicen=tabla.filter(t=>t.regla[0]===t.regla[1]&&t.regla[0]===t.regla[2]&&t.regla[0]!==t.regla[3])
 const minimo=Math.min(...tabla.map(t=>t.extra))
 return {n:a.length,izq,tabla,fijan,predicen,minimo,mejores:tabla.filter(t=>t.extra===minimo),circulo:calcular(a,t=>t.x.startsWith('021:')?'M':'P',izq)}
}
const conjuntos={origen:sin76.filter(t=>t.conocida),todos:filas,sin76,
 sin13:sin76.filter(t=>t.forma!=='13'),sinFamilia13:sin76.filter(t=>t.forma!=='13'&&t.forma!=='V13'),
 sinI3b:sin76.filter(t=>t.id!=='3:65'),cierre:sin76.filter(t=>t.cierre),
 literal755:sin76.filter(t=>t.z==='755')}
const informe=Object.fromEntries(Object.entries(conjuntos).map(([k,g])=>[k,[true,false].map(izq=>opciones(g,izq))]))
salida('costeNombres',{hashM,firmas,claves,filas,informe})

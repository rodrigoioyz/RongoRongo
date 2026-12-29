// B289–B291 · node baston/formasTresCentros.js I.csv tablets.json [--verificar]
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


const objetivos=['013','001V','087','001']
function fila({l,k,s,g,i}){
 const antes=g[i-1],z=g[i+1]
 const x=ini(antes)?antes:null
 const limite=barras(l).includes(k+2)?'barra':ini(g[i+2])?'inicio':'otro'
 const adm=!!x&&ok(z)&&!ini(z)
 return {l,k,s,antes,x,z,limite,adm,despues:g[i+2]??null,
  clase:x==='090.076'?'simple':triple(x)?'marcado':x?'otro':ini(g[i-2])?'tercero':'resto'}
}
const campo=iu().filter(t=>objetivos.includes(t.s)).map(fila)
const registro=iu().filter(({s})=>!objetivos.includes(s)&&(/001V/.test(s)||nums(s).some(x=>[13,87].includes(x)))).map(fila)
const clasifica=t=>Object.fromEntries(['simple','marcado','otro','tercero','resto'].map(k=>[k,t.filter(x=>x.clase===k).length]))
const res=objetivos.map(signo=>{
 const f=campo.filter(t=>t.s===signo)
 const a=f.filter(t=>t.adm)
 return {signo,n:f.length,clases:clasifica(f),admisibles:a.length,cerrados:a.filter(t=>t.limite!=='otro').length,
  x:[...new Set(a.map(t=>t.x))],z:[...new Set(a.map(t=>t.z))],comoInicio:registro.filter(t=>t.s===signo+'.076').length}
})
// Dadas las posiciones interiores elegibles, preservar el número de centros por línea.
// Cuenta descriptiva. Prueba de concentración en una base, antes de exigir grupo derecho.
function concentracion(signo){
 const producto=(n,m,r)=>{let z=1;for(let i=0;i<r;i++)z*=(m-i)/(n-i);return z}
 const lineas=[]
 for(const l of orden){
  const a=iu().filter(t=>t.l===l&&ini(t.g[t.i-1])&&ok(t.s)&&!ini(t.s))
  const b=a.filter(t=>t.s===signo),r=b.length
  if(!r)continue
  const n=a.length,m=a.filter(t=>t.g[t.i-1]==='090.076').length
  lineas.push({l,n,m,r,simple:b.filter(t=>t.g[t.i-1]==='090.076').length,azarTodos:producto(n,m,r)})
 }
 return {signo,lineas,todos:lineas.reduce((a,t)=>a*t.azarTodos,1)}
}
const concentrado=concentracion('013')
const alta=iu().filter(t=>/^(013|001V|087)\??$/.test(t.s)&&/^.+[.:]076\??$/.test(t.g[t.i-1])&&!ini(t.g[t.i-1])||t.s==='013?').map(fila)
const externas=Object.entries(T).flatMap(([pieza,t])=>Object.entries(t).flatMap(([id,r])=>{
 const g=r.replace(/\*$/,'').split('-')
 return g.flatMap((s,i)=>/^(0*13|0*1V|0*87[a-z]?)$/.test(s)?[{pieza,id,k:i+1,s,vecinos:g.slice(Math.max(0,i-2),i+3)}]:[])
}))
salida('formasTresCentros',{hashM,firmas,campo,registro,res,concentrado,alta,externas})

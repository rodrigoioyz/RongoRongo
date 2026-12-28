// B316–B318 · node baston/reglaCompleta.js I.csv tablets.json [--verificar]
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

// Estimar las restricciones sobre los ocho pares posibles (marca sí/no, grafía).
const datos=require('./costeNombres.json')
assert.deepEqual(firmas,datos.firmas)
const claves=['V13','13','V1','87']
const ranuras=[...claves,...claves.map(k=>'021+'+k)]
const filas=datos.filas.filter(t=>t.z!=='076').map(t=>({...t,j:claves.indexOf(t.forma)+(t.x.startsWith('021:')?4:0)}))
const tipos=ranuras.map((r,j)=>({r,id:filas.filter(t=>t.j===j).map(t=>t.id)}))
const patrones=Array.from({length:256},(_,i)=>ranuras.map((_,j)=>i&(1<<j)?'M':'P').join(''))
// Extremos disjuntos verificados en costeNombres. Dos grafías de progenitores
// que comparten un niño exigen lados opuestos. Una grafía de adulto conserva su lado.
function resolver(f,izq=true){
 const aristas=[]
 for(const [i,u] of f.entries())for(const v of f.slice(i+1)){
  const mismoP=izq?u.x===v.x:u.z===v.z,mismoH=izq?u.z===v.z:u.x===v.x
  if(mismoP||mismoH)aristas.push({a:u.id,b:v.id,i:u.j,j:v.j,igual:mismoP})
 }
 const posibles=patrones.filter(p=>aristas.every(a=>(p[a.i]===p[a.j])===a.igual))
 const puestos=ranuras.flatMap((r,j)=>f.some(t=>t.j===j)?[j]:[])
 const observados=[...new Set(posibles.map(p=>puestos.map(j=>p[j]).join('')))]
 const distinguir=posibles.filter(p=>p[0]!==p[7]&&p[1]!==p[7]&&p[2]!==p[7])
 return {n:f.length,puestos,observados,total:posibles.length,aristas,
  distintos:aristas.filter(t=>!t.igual),distinguir:distinguir.length,
  soloCentro:posibles.filter(p=>p.slice(0,4)===p.slice(4)).length}
}
const muestras={todas:filas,otras:filas.filter(t=>!t.conocida),conocidas:filas.filter(t=>t.conocida),
 sin291:filas.filter(t=>t.z!=='291'),sin224:filas.filter(t=>t.z!=='224'),sin755:filas.filter(t=>t.z!=='755'),
 cierre:filas.filter(t=>t.cierre),cierreYGrupo:filas.filter(t=>t.cierre&&t.z!=='224'),
 tresFiltros:filas.filter(t=>t.cierre&&t.z!=='224'&&t.id!=='6:54'),
 sinI3b:filas.filter(t=>t.id!=='3:65')}
const tablas=Object.fromEntries(Object.entries(muestras).map(([k,f])=>[k,[resolver(f),resolver(f,false)]]))
// ¿Puede inferirse una oposición sin ninguno de los pares que sugirieron el modelo?
const parejas=tablas.todas[0].distintos
const pruebas=parejas.map(t=>{
 const fuera=filas.filter(r=>r.id!==t.a&&r.id!==t.b)
 const resto=resolver(fuera)
 const prediccion=patrones.filter(p=>resto.aristas.every(a=>(p[a.i]===p[a.j])===a.igual))
 return {retiradas:[t.a,t.b],n:prediccion.length,opuestos:prediccion.filter(p=>p[t.i]!==p[t.j]).length}
})
salida('reglaCompleta',{hashM,firmas,ranuras,tipos,tablas,pruebas})

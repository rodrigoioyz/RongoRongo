// B292–B295 · node baston/dosProgenitores.js I.csv tablets.json [--verificar]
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


const firmasAnteriores=require('./formasTresCentros.json')
assert.deepEqual(firmasAnteriores.firmas,firmas)
const claves=['013','001V','087']
const previos=['4:83','5:7','5:24','6:95','6:54','13:48']
const filas=firmasAnteriores.campo.filter(t=>t.adm&&claves.includes(t.s)).map(t=>({
 id:t.l+':'+t.k,x:t.x.slice(0,-4),centro:t.s,z:t.z,cierre:t.limite!=='otro',conocida:previos.includes(t.l+':'+t.k)
}))
const sin76=filas.filter(t=>t.z!=='076')
const universos={
 seis:filas.filter(t=>t.conocida),otros:filas.filter(t=>!t.conocida),
 otrosSin76:sin76.filter(t=>!t.conocida),todos:filas,sin76,
 cierre:filas.filter(t=>t.cierre),cierreSin76:sin76.filter(t=>t.cierre),
 cierreSin76Ni224:sin76.filter(t=>t.cierre&&t.z!=='224'),
 cierreSin76Ni224NiI6marcado:sin76.filter(t=>t.cierre&&t.z!=='224'&&t.id!=='6:54')
}
function comprobar(f,regla,izquierda,local=false){
 const padres={},roles={},auto=[],dobles={},grafo={}
 function add(m,k,v,id){((m[k]??={})[v]??=[]).push(id)}
 for(const t of f){
  const prefix=local?t.id.split(':')[0]+'/':''
  const padre=prefix+(izquierda?t.x:t.z),hijo=prefix+(izquierda?t.z:t.x)
  const rol=regla==='circulo'?(t.x.includes('021:')?'M':'P'):regla[claves.indexOf(t.centro)]
  if(padre===hijo)auto.push(t.id)
  add(padres,hijo+' '+rol,padre,t.id)
  add(roles,padre,rol,t.id)
  add(dobles,hijo,rol,t.id)
  add(grafo,padre,hijo,t.id)
 }
 function ciclo(v,camino){
  if(camino.includes(v))return true
  return Object.keys(grafo[v]||{}).some(w=>ciclo(w,camino.concat(v)))
 }
 const ciclos=Object.keys(grafo).filter(x=>ciclo(x,[]))
 const varios=m=>Object.fromEntries(Object.entries(m).filter(([k,v])=>Object.keys(v).length>1))
 const exceso=varios(padres),cambios=varios(roles)
 return {regla,exceso,cambios,auto,ciclos,ambos:varios(dobles),
  compatible:!Object.keys(exceso).length&&!Object.keys(cambios).length&&!auto.length&&!ciclos.length}
}
const reglas=Array.from({length:8},(_,i)=>claves.map((_,k)=>i&(1<<k)?'M':'P').join(''))
const tabla=Object.fromEntries(Object.entries(universos).map(([u,f])=>[u,[true,false].map(izquierda=>{
 const casos=reglas.map(r=>comprobar(f,r,izquierda))
 const fijas=casos.filter(d=>d.compatible).map(d=>d.regla)
 return {n:f.length,izquierda,casos,fijas,soloCirculo:comprobar(f,'circulo',izquierda),
 porLinea:reglas.filter(r=>comprobar(f,r,izquierda,true).compatible)}
})]))
// Buscar subconjuntos incompatibles de tamaño mínimo, acotando a cuatro filas.
function elegir(f,k){return !k?[[]]:f.length<k?[]:f.flatMap((t,i)=>elegir(f.slice(i+1),k-1).map(r=>[t,...r]))}
function minimo(f,izq){
 const r=reglas.slice(0,4)
 if(r.some(k=>comprobar(f,k,izq).compatible))return null
 for(let n=1;n<=4;n++){
  const x=elegir(f,n).filter(g=>!r.some(k=>comprobar(g,k,izq).compatible))
  if(x.length)return {n,grupos:x.map(q=>q.map(t=>t.id))}
 }
 return {n:'>4'}
}
const minimos=[true,false].map(z=>minimo(sin76,z))
const reparaciones=sin76.map(f=>{
 const g=sin76.filter(t=>t!==f)
 return {quita:f.id,fijas:reglas.filter(k=>comprobar(g,k,true).compatible)}
}).filter(t=>t.fijas.length)
const soloLocal=sin76.filter(t=>t.id.startsWith('3:'))
const i3=reglas.map(k=>comprobar(soloLocal,k,true))
const circuloSinDistincion=sin76.map(t=>({...t,x:t.x.replace('021:','')}))
const fundir=reglas.filter(k=>comprobar(circuloSinDistincion,k,true).compatible)
const cruces=sin76.filter(t=>!t.conocida).flatMap((t,i,a)=>a.slice(i+1).filter(u=>u.z===t.z&&u.centro!==t.centro).map(u=>[t.id,u.id]))
salida('dosProgenitores',{hashM,firmas,claves,filas,tabla,minimos,reparaciones,i3,fundir,cruces})

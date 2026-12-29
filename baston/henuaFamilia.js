// B313–B315 · node baston/henuaFamilia.js I.csv tablets.json [--verificar]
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

const c={matua:34,poki:561,tamaiti:23,hanau:85}
const h=require('./henuaTresCentros.json')
const vecinos=require('./margenHenua.json')
assert.deepEqual(h.firmas,firmas)
assert.deepEqual(vecinos.firmas,firmas)
const objetivo={Aa2:69,Br10:3,Bv6:2,Ev4:15,Br5:4,Er4:13,Ev6:8}
const registro=Object.fromEntries(O[0].map(([id,w])=>[id,w]))
const contiene=(t,cod)=>cod.some(k=>t.includes(k))
const code=Object.values(c)
const buscas={...Object.fromEntries(Object.entries(c).map(([k,v])=>[k,[v]])),familia:code}
const alrededor=(w,j,d,cod)=>w.slice(Math.max(0,j-d),j+d+1).some(t=>contiene(t,cod))
const oral=Object.fromEntries(Object.entries(buscas).map(([k,cod])=>{
 const posiciones=Object.entries(registro).flatMap(([id,w])=>w.flatMap((t,i)=>contiene(t,cod)?[{id,n:i+1,henua:w.flatMap((u,j)=>Math.abs(j-i)<=2&&u.includes(6)?[j+1]:[])}]:[]))
 const contrastes=[0,1,2].map(d=>{
  const todas=Object.entries(registro).flatMap(([id,w])=>w.flatMap((t,i)=>t.includes(6)?[{id,n:i+1,junto:alrededor(w,i,d,cod)}]:[]))
  const proporciones=Object.keys(objetivo).map(id=>{
   const a=todas.filter(t=>t.id===id)
   assert(a.some(t=>t.n===objetivo[id]))
   return {id,n:a.length,k:a.filter(t=>t.junto).length,observado:a.find(t=>t.n===objetivo[id]).junto}
  })
  return {d,total:todas.length,cerca:todas.filter(t=>t.junto).length,proporciones,
   media:proporciones.reduce((s,t)=>s+t.k/t.n,0),cero:proporciones.reduce((s,t)=>s*(1-t.k/t.n),1)}
 })
 return [k,{posiciones,contrastes}]
}))
const control=h.resumen.map((m,e)=>{
 const a=m.filas.filter(r=>['001V','013','087'].includes(r.clase))
 const revisiones=a.map(r=>{
  const w=registro[r.id]
  const familia=w.flatMap((t,j)=>contiene(t,code)?[{w:j+1,distancia:Math.abs(j+1-r.p)}]:[])
  return {id:r.id,k:r.k,clase:r.clase,p:r.p,familia,acierto:familia.some(t=>t.distancia<=2)}
 })
 const local=vecinos.lista[e].detalle.map(r=>{
  const j=objetivo[r.id]
  assert(r.sw.includes(j)&&registro[r.id][j-1].includes(6))
  return {id:r.id,j,cerca:alrededor(registro[r.id],j-1,2,code)}
 })
 return {revisiones,local}
})
// Buscar una coincidencia oral de los dos vocablos fuera de las siete asignaciones.
const juntos=O.map(o=>o.flatMap(([id,w,g])=>w.flatMap((t,j)=>{
 if(!t.includes(6)||!contiene(t,code))return []
 const p=1+Math.floor((j+.5)*g.length/w.length)
 return [{id,w:j+1,segmento:t,p,ventana:g.slice(Math.max(0,p-3),p+2),
   centros:g.flatMap((u,i)=>u.includes(13)||u.includes(87)||u.join()==='1'?[i+1]:[])}]
})))
salida('henuaFamilia',{hashM,firmas,c,objetivo,oral,control,juntos})

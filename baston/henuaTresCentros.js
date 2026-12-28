// B299–B302 · node baston/henuaTresCentros.js I.csv tablets.json [--verificar]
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

// Inventario gráfico sin consultar las palabras. O conserva el orden del recitado.
const V={Aa2:68,Br10:3,Bv6:2,Ev4:13}
const literales=Object.fromEntries('ABCE'.split('').flatMap(x=>Object.entries(T[x]).flatMap(([id,str])=>{
 const g=str.split('-')
 return g.flatMap((t,i)=>/^0*1V$/.test(t)?[[id,i+1]]:[])
})))
assert.deepEqual(literales,{Aa2:68,Br10:3,Bv6:2,Ev4:30})
const H=6,base=O[0].flatMap(t=>t[1])
const codigos=[...new Set(base.flat())].sort((a,b)=>a-b)
const resumen=O.map((o,e)=>{
 const filas=[],lineas=Object.fromEntries(o.map(([id,w])=>[id,w]))
 for(const [id,w,g] of o){
  assert.deepEqual(w,O[0].find(t=>t[0]===id)[1])
  const v=V[id]
  if(v){
   assert.equal(g[v-1].join('.'),'1')
   assert.deepEqual(g.slice(Math.max(0,v-2),v+1).map(t=>t.join('.')),{
    Aa2:['280','1','160'],Br10:['739','1','101'],Bv6:['1','1',e?'42.65':'65.42'],Ev4:['380.1','1','1']
   }[id])
  }
  g.forEach((t,i)=>{
   const clase=t.join('.')==='1'?(i+1===v?'001V':'1 sin V identificada'):
    t.join('.')==='13'?'013':t.join('.')==='87'?'087':t.includes(13)?'con 013':null
   if(!clase)return
   const p=1+Math.floor((i+.5)*w.length/g.length)
   const cerca=w.flatMap((r,j)=>r.includes(H)&&Math.abs(j+1-p)<=2?[j+1]:[])
   filas.push({id,k:i+1,grupo:t,clase,p,cerca})
  })
 }
 const radio=(r,d,z=0)=>{
  const w=lineas[r.id],n=w.length,lista=[]
  for(let j=Math.max(r.p-1-d,0);j<Math.min(n,r.p+d);j++)lista.push(...w[(j+z)%n])
  return new Set(lista)
 }
 const objetivos=filas.filter(r=>['001V','013'].includes(r.clase))
 assert.equal(new Set(objetivos.map(r=>r.id)).size,7)
 function medir(a,d){
  const registros=a.map(r=>{
   const all=lineas[r.id].map((_,z)=>radio(r,d,z))
   return {observado:all[0],all}
  })
  const comun=codigos.filter(c=>registros.every(t=>t.observado.has(c)))
  const medida=c=>{
   const f=registros.map(t=>t.all.filter(u=>u.has(c)).length/t.all.length)
   return {codigo:c,aciertos:registros.filter(t=>t.observado.has(c)).length,media:f.reduce((x,y)=>x+y,0),
    // Solo para una observación por línea. Los distintos signos de la misma línea no son ensayos independientes.
    todos:new Set(a.map(t=>t.id)).size===a.length?f.reduce((x,y)=>x*y,1):null}
  }
  return {d,n:a.length,...medida(H),comunes:comun.map(medida)}
 }
 const analisis=Object.fromEntries([...new Set(filas.map(r=>r.clase)),'ambos'].map(c=>{
  const a=c==='ambos'?objetivos:filas.filter(r=>r.clase===c)
  return [c,[0,1,2].map(d=>medir(a,d))]
 }))
 // Elección del vocablo solo con 1 desnudo de otras líneas. Exceso absoluto en ventanas de ±1 y ±2.
 const fuera=filas.filter(t=>t.clase==='1 sin V identificada'&&!objetivos.some(r=>r.id===t.id))
 const transferencia=[1,2].map(d=>{
  const obs=new Map(),esp=new Map()
  for(const r of fuera){
   const w=lineas[r.id]
   w.forEach((_,z)=>{
    for(const c of radio(r,d,z)){
     if(!z)obs.set(c,1+(obs.get(c)||0))
     esp.set(c,1/w.length+(esp.get(c)||0))
    }
   })
  }
  const top=codigos.map(c=>({c,observado:obs.get(c)||0,esperado:esp.get(c)||0,exceso:(obs.get(c)||0)-(esp.get(c)||0)}))
   .sort((a,b)=>b.exceso-a.exceso||a.c-b.c).slice(0,5)
  return {d,n:fuera.length,lineas:new Set(fuera.map(r=>r.id)).size,top}
 })
 return {filas,analisis,transferencia}
})
salida('henuaTresCentros',{hashM,firmas,codigos:codigos.length,segmentos:base.length,conHenua:base.filter(w=>w.includes(H)).length,resumen})

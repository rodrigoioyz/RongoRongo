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
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const unicos=v=>[...new Set(v)].sort()
const tradicion=id=>'HPQ'.includes(id[0])?'HPQ':id[0]
// B345–B346. Cinco ocasiones se usa como control después del primer recuento.
function huecos(m,literal){
 const casos=[]
 const forma=s=>literal?s:s.replace(/[a-z]/gi,'')
 for(let [id,g] of m)for(let i=1;i<g.length-1;i++){
  const s=g[i]
  if(!ok(s)||nums(s).length!==1||!ok(g[i-1])||!ok(g[i+1]))continue
  const posibles=[],largos=[]
  for(let d=1;d<=3;d++){
   if(i<d||i+d>=g.length)continue
   const a=g.slice(i-d,i),b=g.slice(i+1,i+1+d)
   if(![...a,...b].every(ok))continue
   posibles.push(d)
   if(a.every((u,j)=>forma(u)===forma(b[j])))largos.push(d)
  }
  casos.push({id,k:i+1,s,n:n(s),posibles,largos})
 }
 function resumen(a){
  return {n:a.length,huecos:a.filter(t=>t.largos.length).length,porLargo:[1,2,3].map(d=>[a.filter(t=>t.largos.includes(d)).length,a.filter(t=>t.posibles.includes(d)).length])}
 }
 function zFuera(a){return a.every(t=>!t.id.startsWith("I"))}
 function cruce(a,agrupar){
  const huella=t=>agrupar?tradicion(t.id):t.id[0],lista=[]
  for(const num of unicos(a.filter(t=>t.largos.length).map(t=>t.n))){
   const b=a.filter(t=>t.n===num)
   const corto=unicos(b.filter(t=>t.largos.includes(1)).map(huella))
   const largo=unicos(b.filter(t=>t.largos.some(d=>d>1)).map(huella))
   if(corto.some(u=>largo.some(v=>v!==u)))lista.push({num,corto,largo})
  }
  const cinco=unicos(a.map(t=>t.n)).filter(num=>a.filter(t=>t.n===num).length===5)
  const coetaneos=cinco.map(num=>{
   const v=a.filter(t=>t.n===num)
   return {num,tradiciones:unicos(v.map(huella)),conCopias:v.filter(t=>t.largos.length).length,dosLargos:lista.some(t=>t.num===num)}
  })
  return {agrupar,valores:unicos(a.map(t=>t.n)).length,lista,cinco:zFuera(a)&&agrupar?coetaneos:undefined}
 }
 const tablas=['todo','I','fuera'].map(z=>{
  const a=casos.filter(t=>z==='todo'||(z==='I')===(t.id[0]==='I'))
  const controles=[1,13,87].map(c=>({c,...resumen(a.filter(t=>t.n===c))}))
  return {z,...resumen(a),controles,cruce:[cruce(a,false),cruce(a,true)]}
 })
 const blancos=casos.filter(t=>t.n===13).map(t=>{
  const g=m.find(([id])=>id===t.id)[1]
  const otros=casos.filter(r=>r.id===t.id&&r.k!==t.k)
  return {...t,iz:g.slice(Math.max(0,t.k-4),t.k-1),de:g.slice(t.k,t.k+3),otros:resumen(otros),mismos:otros.filter(r=>r.largos.some(d=>t.largos.includes(d))).map(r=>[r.k,r.s,r.largos])}
 })
 return {tablas,blancos,centros:casos.filter(t=>t.largos.length).map(t=>[t.id,t.k,t.s,t.largos])}
}
const estudios=[huecos(literal,true),...piezas.map(m=>huecos(m,false))]
salida('repeticiones13',{hashM,firmas,estudios})

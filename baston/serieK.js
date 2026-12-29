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

// B341. Primera celda de secuencias alternas. G y K son el objetivo conocido.
function medir(m,conLetras){
 const limpiar=s=>conLetras?s:nums(s).join('.')
 const series=[]
 for(const [id,g] of m)for(let i=0;i<g.length-4;i++){
  const s=g[i]
  if(!ok(s)||partes(s).length!==2||!s.includes('.'))continue
  const objetivo=/^[GK]/.test(id)&&/^[GK][ar]2$/.test(id)&&g[i-1]==='203'
  if(!objetivo&&/^[GK]/.test(id))continue
  let cadena=[s]
  for(let j=i+2;j<g.length;j+=2){
   const u=g[j]
   if(!ok(u)||!ok(g[j-1])||!u.includes('.')||partes(u).length!==2)break
   if(partes(limpiar(u))[1]!==partes(limpiar(s))[1])break
   if(j>i+2&&limpiar(u)!==limpiar(g[i+2]))break
   cadena.push(u)
  }
  if(cadena.length>2||objetivo)series.push({id,k:i+1,objetivo,cadena,intercalados:cadena.slice(1).map((s,j)=>g[i+2*j+1]),iguales:limpiar(s)===limpiar(cadena[1])})
 }
 const controles=[]
 for(const final6 of [true,false])for(const profundidad of [2,3,4,5]){
  const a=series.filter(t=>!t.objetivo&&(!final6||nums(t.cadena[0])[1]===6)&&t.cadena.length>profundidad)
  controles.push({final6,profundidad,n:a.length,iguales:a.filter(t=>t.iguales).length,lineas:new Set(a.map(t=>t.id)).size})
 }
 const objetivos=series.filter(t=>t.objetivo)
 assert.deepEqual(objetivos.map(t=>t.k).sort((a,b)=>a-b),[2,12])
 return {conLetras,objetivos,controles,otras:series.filter(t=>!t.objetivo)}
}
const resultados=[medir(literal,true),...piezas.map(m=>medir(m,false))]
const slots=piezas.map(m=>m.flatMap(([id,g])=>/^[GK][ar]2$/.test(id)?[{id,inicio:g.indexOf('203')+2,doce:g.slice(g.indexOf('203'),g.indexOf('203')+12)}]:[]))
salida('serieK',{hashM,firmas,resultados,slots})

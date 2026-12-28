// B252–B253 · node baston/formas021.js I.csv tablets.json [--verificar]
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

const ficha=iu().filter(r=>ok(r.s)&&(r.s.includes(':')||nums(r.s).includes(21))).map(({l,k,i,g,s})=>{
 const tipo=s.startsWith('021:')?'apilado21':s.includes(':')?'otroApilado':'reducido21'
 const anterior=g[i-1]??null,sig=g[i+1]??null, siguiente2=g[i+2]??null
 const marca=v=>barras(l).includes(v)
 const despues=marca(k+1)?'barra':!ok(sig)?'duda':ini(sig)?'inicio':'otro'
 const antes=marca(k-1)?'barra':!ok(anterior)?'duda':ini(anterior)?'inicio':'otro'
 const lleva=nums(s).includes(76)
 return {l,k,s,tipo,lleva,inicio:ini(s),antes,despues,anterior,sig,siguiente2,
    amplio:despues==='barra'||possible(sig),familia:nums(s).some(n=>[90,92,95].includes(n))}
})
function resumir(a){
 const b=a.filter(x=>!x.lleva)
 return {n:a.length,familia:a.filter(x=>x.familia).length,final:a.filter(x=>x.inicio).length,
 sin076:b.length,antesInicio:b.filter(x=>x.despues==='inicio').length,antesBarra:b.filter(x=>x.despues==='barra').length,
 dudas:b.filter(x=>x.despues==='duda').length,amplio:b.filter(x=>x.amplio).length,
 sigueInicio:b.filter(x=>x.antes==='inicio').length}
}
const tablas=[false,true].map(quitar=>{
 const f=ficha.filter(x=>!quitar||!triple(x.s))
 return {quitar,...Object.fromEntries(['apilado21','otroApilado','reducido21'].map(k=>[k,resumir(f.filter(x=>x.tipo===k))]))}
})
const base90=iu().filter(r=>ok(r.s)&&r.s.includes(':')&&nums(r.s).includes(90)).map(({l,k,s,g,i})=>[l,k,s,g[i+1]])
const extendido=iu().filter(r=>ok(r.s)&&nums(r.s).includes(21)&&r.s.includes(':')&&r.s.startsWith('021:')||ok(r.s)&&nums(r.s)[0]===21&&nums(r.s).length===1&&ok(r.g[r.i+1])&&nums(r.g[r.i+1]).includes(90)).map(({l,k,s,g,i})=>[l,k,g.slice(Math.max(i-1,0),i+4)])
const estables=M.map(m=>m.filter(([id])=>id.startsWith('I')).flatMap(([id,g])=>g.flatMap((z,i)=>z.includes(21)?[[id,i+1,g[i-1]??null,z,g[i+1]??null]]:[])))
salida('formas021',{hashM,firmas,tablas,base90,extendido,estables,ficha})

// B284–B285 · node baston/ventana088.js I.csv tablets.json [--verificar]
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


function casos(m,laguna){
 const tramos=[]
 for(const [id,G] of m){
  let a=null
  for(const [i,g] of G.entries()){
   if(g.join()!=='380,1'&&!(laguna&&g.join()==='0,1'))continue
   if(a!==null){
    const inter=G.slice(a+1,i)
    const paso=inter.some((v,j)=>j>0&&v.includes(47))
    tramos.push({id,desde:a+1,hasta:i+1,flancos:[G[a],g],inter,paso,
     oculto:inter[0]??null})
   }
   a=i
  }
 }
 return {laguna,n:tramos.length,objetivos:tramos.filter(t=>t.paso),tramos}
}
const contraste=M.map(m=>[false,true].map(d=>casos(m,d)))
const finalC=O.map(o=>o.flatMap(([id,W,G])=>{
 const g=G.length,w=W.length
 const tieneVae=G[g-4]?.join()==='60'&&W[w-4]?.includes(209)
 const a=G.slice(-3).map(t=>t[0])
 if(tieneVae)return [{id,g,w,tieneVae,a,ultimos:G.slice(-4),voz:W.slice(-4)}]
 return []
}))
const otros=O.map(o=>o.flatMap(([id,W,G])=>W.flatMap((w,i)=>w.includes(632)?[{id,k:i+1,w,g88:G.flatMap((g,p)=>g.includes(88)?[p+1]:[])}]:[])))
salida('ventana088',{hashM,firmas,contraste,finalC,otros})

// B238–B239 · node baston/puesto087.js I.csv tablets.json [--verificar]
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

const X=s=>ok(s)&&nums(s).slice(1).includes(76)
function ventanas(modo){
 const serie=[]
 for(let l=1;l<=14;l++){
  const G=tok(l,modo)
  for(const [i,{s,k}] of G.entries()){
   if(!triple(s)&&!nums(s).includes(87))continue
   const left=G.findLastIndex((x,j)=>j<i&&x.s==='/')
   let right=G.findIndex((x,j)=>j>i&&x.s==='/')
   if(right<0)right=G.length
   const prev=G.slice(left+1,i),post=G.slice(i+1,right)
   const xs=prev.filter(x=>X(x.s)),xb=prev.filter(x=>ini(x.s))
   const anchors=post.filter(x=>possible(x.s))
   const prevX=xs.at(-1)?.k??null, prox=anchors[0]?.k??null
   const dist=prevX?k-prevX:null
   const puesto=X(s)?'X':!prevX?'?':dist===1?'Y':dist===2?'Z':'posterior'
   serie.push({l,k,s,barraIz:G[left]?.k??null,barraDe:G[right]?.k??null,
    prev:prev.map(x=>x.s),nX:xs.length,nXfinal:xb.length,prevX,prox,dist,puesto,
    hasta:post.slice(0,prox?prox-k:4).map(x=>x.s),posibleX:prev.filter(x=>possible(x.s)).length,
    dudas:prev.filter(x=>!ok(x.s)).map(x=>x.k)})
  }
 }
 return serie
}
const comun=ventanas('comun'),csvSolo=ventanas('csv'),impreso=ventanas('impreso')
const ediciones=M.map((m,e)=>m.filter(([id])=>id[0]==='I').flatMap(([id,g])=>
 g.flatMap((a,i)=>{
  if(!a.includes(87)&&!(a.includes(90)&&a.includes(21)&&a.includes(76)))return []
  const l=e?orden[+id.slice(2)-1]:+id.slice(2)
  const p=g.slice(0,i).findLastIndex(v=>v.length===1&&v[0]===0)
  const prev=g.slice(p+1,i)
  return [{id,l,k:i+1,a,nInicio:prev.filter(v=>v.slice(1).includes(76)&&!v.includes(0)).length,
   nFinal:prev.filter(v=>v.length>1&&v.at(-1)===76&&!v.includes(0)).length,
   desdeCero:prev.slice(-5),despues:g.slice(i+1,i+5)}]
 })))
salida('puesto087',{hashM,firmas,comun,csvSolo,impreso,ediciones})

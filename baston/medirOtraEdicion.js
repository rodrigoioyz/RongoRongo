// B251 · node baston/medirOtraEdicion.js I.csv tablets.json [--verificar]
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
// Cada bloque condiciona el número de entradas iniciales. No se sortean parejas aisladas.
function exacta(bloques,objetivo){
 let dist=new Map([[0,1]]),observado=0
 for(const grupo of bloques){
  const A=grupo
  const n=A.filter(t=>t.barra).length
  if(!n||n===A.length)continue
  function valor(b){
   let z=0
   if(objetivo==='y'){
    for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)if(b[i]===b[j]&&A[i].y===A[j].y)z++
   }else for(let i=0;i<b.length;i++)if(b[i]&&A[i].sec.length===3)z++
   return z
  }
  observado+=valor(A.map(t=>t.barra))
  const parc=new Map()
  function rec(b,f){
   if(f<0||f>A.length-b.length)return
   if(b.length===A.length){const z=valor(b);parc.set(z,(parc.get(z)||0)+1);return}
   rec([...b,true],f-1);rec([...b,false],f)
  }
  rec([],n)
  const nueva=new Map()
  for(const [x,c] of dist)for(const [y,d] of parc)nueva.set(x+y,(nueva.get(x+y)||0)+c*d)
  dist=nueva
 }
 const total=[...dist.values()].reduce((s,x)=>s+x,0)
 assert(Number.isSafeInteger(total))
 const cola=[...dist].reduce((s,[x,c])=>s+(x>=observado?c:0),0)
 const media=[...dist].reduce((s,[x,c])=>s+x*c,0)/total
 return {observado,media,total,cola,proporcion:cola/total,dist:Object.fromEntries(dist)}
}

const r0=require('./barrasPares.json').salidas[0]
assert(!r0.amplio&&r0.letras&&r0.modo==='comun')
const base=r0.detalle.flatMap(x=>x.datos.filter(t=>t.cerrado&&x.A.length&&x.B.length))
assert.equal(base.length,70)
function tabla(a,b){
 const t=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0))
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)t[i+1][j+1]=Math.max(t[i][j+1],t[i+1][j],t[i][j]+Number(a[i]===b[j]))
 return t
}
function alinear(e,l){
 const id=mline(e,l),ref=tok(l),G=M[e].find(t=>t[0]===id)[1]
 const a=ref.map(({s})=>ok(s)?clean(s):'0'),b=G.map(g=>g.join('.'))
 const n=a.length,m=b.length
 const p=tabla(a,b),q=tabla([...a].reverse(),[...b].reverse()),opt=p[n][m]
 const pos=a.map((x,i)=>{
  let omite=false
  const lugares=[]
  for(let j=0;j<=m;j++){
   if(p[i][j]+q[n-i-1][m-j]===opt)omite=true
   if(j<m&&x===b[j]&&p[i][j]+1+q[n-i-1][m-j-1]===opt)lugares.push(j)
  }
  return !omite&&lugares.length===1?lugares[0]:-1
 })
 const apto=g=>g?.length>0&&g.every(x=>x&&x!==999)
 const iniM=g=>apto(g)&&g.length>1&&g.at(-1)===76
 const ceros=pos.filter((v,i)=>v>=0&&ref[i].s==='/')
 return base.filter(r=>r.l===l).map(r=>{
  const i=ref.findIndex(t=>t.k===r.k&&t.s===r.s)
  assert(i>=0)
  const j=pos[i]
  const dato={l,k:r.k,s:r.s,barra:r.barra,csv:r.sec.length,id,j:j<0?null:j+1}
  if(j<0)return {...dato,causa:'alineacion'}
  if(r.barra?(!ceros.includes(j-1)||pos[i-1]!==j-1):!apto(G[j-1]))return {...dato,causa:'izquierda'}
  let h=j+1
  while(h<m&&apto(G[h])&&!iniM(G[h]))h++
  if(!iniM(G[h])&&!ceros.includes(h))return {...dato,causa:'cierre'}
  if(h-j<2)return {...dato,causa:'sinY'}
  return {...dato,sec:G.slice(j,h),causa:null}
 })
}
const registros=M.map((m,e)=>Array.from({length:14},(_,i)=>alinear(e,i+1)).flat())
const grupos=(e,comun)=>{
 const F={}
 registros[e].forEach((r,i)=>{
  const u=registros[1-e][i]
  assert.equal(r.l+':'+r.k,u.l+':'+u.k)
  if(r.causa||comun&&u.causa)return
  ;(F[r.l+' '+r.s]??=[]).push(r)
 })
 const g=Object.values(F).filter(L=>L.some(x=>x.barra)&&L.some(x=>!x.barra))
 const tot=g.flat()
 const sum=[true,false].map(f=>{
  const m=tot.filter(r=>r.barra===f)
  return {n:m.length,tres:m.filter(x=>x.sec.length===3).length,antes:m.filter(x=>x.csv===3).length}
 })
 const dist=exacta(g,'tres');assert.equal(dist.observado,sum[0].tres)
 return {bloques:g.length,sum,dist,cambios:tot.filter(x=>x.csv!==x.sec.length)}
}
salida('medirOtraEdicion',{hashM,firmas,registros,porEdicion:[0,1].map(e=>grupos(e,false)),comun:[0,1].map(e=>grupos(e,true))})
// B256–B257 · node baston/seccion087.js I.csv tablets.json [--verificar]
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

const objetos=iu().filter(x=>triple(x.s)).map(({l,k,i,g})=>({l,k,r:orden.indexOf(l)+1,
 barra:barras(l).includes(k-1),y:g[i+1],es87:g[i+1]==='087'}))
const quitar=[[21],[87],[90],[76],[21,87,90],[21,87,90,76],[21,87,90,76,88,607,755,150]]
function costes(m,e,omitir){
 const lineas=orden.map(l=>{
  const id=mline(e,l),G=m.find(w=>w[0]===id)[1]
  const f={}
  for(const g of G){
   if(!g.length||g.some(x=>x===0||x===999||omitir.includes(x)))continue
   const k=g.join('.')
   f[k]=(f[k]||0)+1
  }
  const norm=Math.sqrt(Object.values(f).reduce((a,b)=>a+b*b,0))
  assert(norm>0)
  return {id,f,norm,n:Object.values(f).reduce((a,b)=>a+b,0)}
 })
 function costo(L){
  let suma=0
  for(const a of L)for(const b of L){
   let dot=0
   for(const [k,v] of Object.entries(a.f))dot+=v*(b.f[k]||0)
   suma+=dot/(a.norm*b.norm)
  }
  return L.length-suma/L.length
 }
 const cortes=Array.from({length:11},(_,i)=>i+2).map(k=>[k,costo(lineas.slice(0,k))+costo(lineas.slice(k))]).sort((a,b)=>a[1]-b[1])
 return {omitir,n:lineas.reduce((z,w)=>z+w.n,0),cortes}
}
function binom(n,k){let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r}
function balance(f,corte){
 const grupos=[f.filter(x=>x.r<=corte),f.filter(x=>x.r>corte)]
 return grupos.map(a=>{
  const int=a.filter(x=>!x.barra)
  const post=a.filter(x=>x.barra)
  const n87=a.filter(x=>x.es87).length
  return {lineas:a.map(x=>x.l),interiores:int.map(x=>x.y),trasBarra:post.map(x=>x.y),
    mixto:!!(int.length&&post.length),combinaciones:binom(a.length,n87)}
 })
}
function tabla(f){
 return Array.from({length:11},(_,i)=>{
  const corte=i+2,grupos=balance(f,corte)
  return {corte,grupos,nMixtos:grupos.filter(x=>x.mixto).length,asignaciones:grupos[0].combinaciones*grupos[1].combinaciones}
 })
}
const matrices=M.map((m,e)=>quitar.map(q=>costes(m,e,q)))
const filas=tabla(objetos),sinI6=tabla(objetos.filter(x=>x.l!==6)),sinTramo=tabla(objetos.filter(x=>x.l<4||x.l>6))
const colapsadas=tabla(objetos.filter(x=>x.l!==5))
salida('seccion087',{hashM,firmas,orden,objetos,matrices,filas,sinI6,sinTramo,colapsadas})
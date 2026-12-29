// B267–B269 · node baston/reciprocos.js I.csv tablets.json [--verificar]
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


const familia=[87,88,78]
const legible=g=>g&&g.length&&g.every(n=>n>0&&n!==999)
function contrastes(m,modo){
 const u=[]
 for(const [id,G] of m){
  const H=modo==='componentes'?G.flatMap((g,p)=>g.map((x,j)=>({g:[x],p:p+1,j:j+1}))):G.map((g,p)=>({g,p:p+1,j:null}))
  for(let i=1;i<H.length-1;i++){
   let {g,p,j}=H[i],a=H[i-1].g,b=H[i+1].g
   if(![a,g,b].every(legible))continue
   let c=g[0]
   if(modo==='sin076'){
    if(a.length>1&&a.at(-1)===76)a=a.slice(0,-1)
    if(b.length>1&&b.at(-1)===76)b=b.slice(0,-1)
   }
   if(modo==='con062'&&g.length===2&&g[1]===62)g=g.slice(0,1)
   if(g.length!==1)continue
   if([...a,...b].some(n=>familia.includes(n))||a.join()===b.join())continue
   u.push({id,p,j,c,a:a.join('.'),b:b.join('.')})
  }
 }
 const v=u.filter(t=>familia.includes(t.c))
 const cruces=[],alternos=[]
 for(let i=0;i<v.length;i++){
  const x=v[i]
  for(const y of v.slice(i+1)){
   if(x.a===y.b&&x.b===y.a)cruces.push([x,y])
   if(x.a===y.a&&x.b===y.b&&x.c!==y.c)alternos.push([x,y])
  }
 }
 const libre=[]
 for(const x of v)for(const y of u)if(x.a===y.b&&x.b===y.a&&!familia.includes(y.c))libre.push([x,y])
 const firmas=new Map()
 for(const t of u){
  const k=t.a+'|'+t.b
  if(!firmas.has(k))firmas.set(k,[])
  firmas.get(k).push(t)
 }
 const fondo=[...firmas].filter(([k,vs])=>vs[0].a<vs[0].b&&firmas.has(vs[0].b+'|'+vs[0].a))
 // Colocar al azar la misma cantidad de centros de la familia, sin reemplazo, sobre flancos fijos.
 const candidatos=fondo.reduce((a,[k,vs])=>a+vs.length*firmas.get(vs[0].b+'|'+vs[0].a).length,0)
 const esperados=candidatos*v.length*(v.length-1)/(u.length*(u.length-1))
 const dobles=fondo.filter(([k,vs])=>vs.some(x=>firmas.get(x.b+'|'+x.a).some(y=>x.c!==y.c)))
 return {modo,candidatos,esperados,total:u.length,distintas:firmas.size,paresEnAmbosSentidos:fondo.length,conCentroDistinto:dobles.length,
  casos:v,porCentro:familia.map(c=>[c,v.filter(x=>x.c===c).length]),cruces,alternos,libre}
}
const tablas=M.map(m=>['grupos','sin076','con062','componentes'].map(z=>contrastes(m,z)))
salida('reciprocos',{hashM,firmas,tablas})

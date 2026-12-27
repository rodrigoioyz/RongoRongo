// B87. node baston/puestoZ.js I.csv [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}


for(const ed of M)assert.equal(ed.length,new Set(ed.map(([l])=>l)).size)
const objetivos=[
 {I:4,C:48,a:'090.076',b:'001',d:'430.076',pos:[['Ia04',96],['Ia8',92]]},
 {I:14,C:48,a:'376.076',b:'211',d:'633.076',pos:[['Ia14',26],['Ia12',25]]},
 {I:8,C:280,a:'029.076',b:'022',d:'326.076',pos:[['Ia08',26],['Ia4',26]]}
]
const ini=g=>leg(g)&&g.length>1&&g.at(-1)===76
const cuantos=xs=>{const c={};for(const x of xs)c[x]=(c[x]||0)+1;return c}

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(raw).digest('hex')
assert.equal(hash,require('./conciliarBarras.json').sha256)
const num=s=>s?.match(/\d{3}/g)?.join('.')||'_'
const barra=s=>/^999[ht]?$/.test(s)
function limpiar(s){return s?.replace(/\([^)]*\)/g,'')||''}
function arranca(s){
 const c=limpiar(s),a=num(c).split('.')
 return !s.includes('(')&&!s.includes('?')&&!a.includes('000')&&a.length>=2&&a.at(-1)==='076'
}
const todo=[]
for(const l of raw.trim().split('\n')){
 const [id,linea]=l.split(','),g=[]
 for(const [j,x] of linea.split('-').entries()){
  const m=x.match(/^(999[ht]?)\.(.*)$/)
  for(const v of m?[m[1],m[2]]:[x])g.push({v,k:j+1,n:num(v)})
 }
 let ult=-1
 for(let i=0;i<g.length;i++)if(arranca(g[i].v)){
  const j=ult
  ult=i
  if(j<0)continue
  const b=barra(g[i-1].v),t=g.slice(j+1,b?i-1:i)
  if(t.length<2||!t.every(z=>!/[?!()]/.test(z.v)&&!barra(z.v)&&!z.n.split('.').some(x=>['076','000'].includes(x))))continue
  todo.push({id,k:g[j].k,x:g[j].v,t:t.map(z=>z.v),barra:b,d:g[i].v})
 }
}
function catalogo(func){
 const reg=[],inverso=[]
 for(const {id,k,x,t,barra,d}of todo){
  const [y,z]=t.map(func)
  const r={id,k,x,y:t[0],z:t[1],n:t.length-1,barra,d}
  if(t.slice(1).every(q=>func(q)===z)&&y!==z)reg.push(r)
  if(t.length>=3&&t.slice(0,-1).every(q=>func(q)===y)&&y!==func(t.at(-1)))inverso.push({id,k,x,t,barra,d})
 }
 const varios=reg.filter(r=>r.n>1).map(r=>{
  const otros=reg.filter(q=>q.n===1&&func(q.x)===func(r.x)&&func(q.y)===func(r.y))
  return {r,otros,identico:otros.filter(q=>func(q.z)===func(r.z)).length}
 })
 return {longitudes:cuantos(reg.map(r=>r.n)),varios,inverso}
}
const literal=catalogo(x=>x)
function variantes(ed){
 const conjuntos=literal.varios.filter(v=>v.otros.length).flatMap(v=>[v.r,...v.otros])
 return conjuntos.map(r=>{
  const seq=[r.x,r.y,...Array(r.n).fill(r.z)].flatMap(z=>num(z).split('.').map(Number))
  const coincidencias=[]
  for(const [l,g] of ed)if(l[0]==='I'){
   const z=g.flatMap((f,i)=>(f.length?f:[0]).map((v,j)=>({v,g:i+1,c:j+1})))
   for(let i=0;i<z.length;i++)if(seq.every((v,j)=>z[i+j]?.v===v))
    coincidencias.push({l,G:z[i].g,C:z[i].c,hasta:z[i+seq.length-1].g,entorno:g.slice(z[i].g-1,z[i+seq.length-1].g+2).map(txt)})
  }
  return {id:r.id,k:r.k,seq,coincidencias}
 })
}
function fuera(ed){
 const hits=[],fondos=[]
 for(const [l,g]of ed){
  if(l[0]==='I')continue
  let j=-1
  for(let i=0;i<g.length;i++){
   if(!ini(g[i]))continue
   const start=j;j=i
   if(start<0)continue
   const t=g.slice(start+1,i)
   if(t.length<3||!t.every(x=>leg(x)&&!x.includes(76)))continue
   const a=t.map(txt),Y=a[0],Z=a.at(-1),m=a.length-1
   const fin=Y!==Z&&a.slice(1).every(x=>x===Z)
   const principio=Y!==Z&&a.slice(0,-1).every(x=>x===Y)
   fondos.push({l,longitud:m})
   if(fin||principio)hits.push({l,k:start+1,n:m,fin,principio,serie:g.slice(start,i+1).map(txt)})
  }
 }
 return {ventanas:cuantos(fondos.map(x=>x.longitud)),piezas:cuantos(fondos.map(x=>x.l[0])),hits}
}
emitir('puestoZ.json',{hash,total:todo.length,literal,numerico:catalogo(num),D1:variantes(M[0]),D2:variantes(M[1]),fuera:M.map(fuera)})

// B88. node baston/cierresBarra.js I.csv [--verificar]
// Sensibilidad. Comparar todos los cortes que marca el CSV, sin pedir un 076 a la derecha.
'use strict'
const fs=require('node:fs')
const assert=require('node:assert/strict')
const path=require('node:path')
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}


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
const cortes=[],rachas=[]
function limpio(v){
 return !!v&&!/[?!()]/.test(v)&&!barra(v)&&!num(v).split('.').includes('000')
}
for(const l of raw.trim().split('\n')){
 const [id,linea]=l.split(','),g=[]
 for(const [j,x] of linea.split('-').entries()){
  const m=x.match(/^(999[ht]?)\.(.*)$/)
  for(const v of m?[m[1],m[2]]:[x])g.push({v,k:j+1,n:num(v)})
 }
 for(let i=0;i<g.length;i++){
  if(barra(g[i].v)){
   let j=i-1
   while(j>=0&&limpio(g[j].v)&&!g[j].n.split('.').includes('076'))j--
   const valida=j>=0&&arranca(g[j].v)
   const t=g.slice(j+1,i).map(x=>x.v),[y,z]=t
   const califica=valida&&t.length>=2&&y!==z&&t.slice(1).every(x=>x===z)
   const d=g[i+1]?.v||''
   cortes.push({id,k:g[i].k,signo:g[i].v,desde:g[j]?.k,x:g[j]?.v,t,d,valida,
    sigueInicio:!!d&&arranca(d),n:califica?t.length-1:0})
  }
  if(!limpio(g[i].v)||g[i-1]?.v===g[i].v||g[i+1]?.v!==g[i].v)continue
  let j=i+1
  while(g[j]?.v===g[i].v)j++
  const d=g[j]?.v||''
  const tipo=barra(d)?'barra':!limpio(d)?'incierto':arranca(d)?'inicio':'otro'
  rachas.push({id,k:g[i].k,antes:g.slice(Math.max(0,i-2),i).map(x=>x.v),z:g[i].v,n:j-i,d,tipo})
 }
}
const elegibles=cortes.filter(a=>a.n>0)
const versiones=elegibles.filter(a=>a.n>=2).map(a=>({a,alternativas:elegibles.filter(b=>b.n===1&&b.x===a.x&&b.t[0]===a.t[0])}))
const balance={barras:cortes.length,conInicio:cortes.filter(a=>a.valida).length,porN:cuantos(elegibles.map(a=>a.n)),
  enB87:cuantos(elegibles.filter(a=>a.sigueInicio).map(a=>a.n)),porDerecha:cuantos(rachas.map(a=>a.tipo))}
emitir('cierresBarra.json',{hash,balance,versiones,rachas,cortes})

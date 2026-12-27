// B92. node baston/basePares.js I.csv [--verificar]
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
const ajustes=require('./conciliarBarras.json')
const comun=(id,pos)=>ajustes.coincidencias.find(x=>x.id==='I'+Number(id.slice(2))&&x.pos===pos)?.par||null
const modelos=require('./puestoZ.json').literal.varios.map(v=>v.r).filter(r=>r.n===2)
assert.equal(modelos.length,6)
const bases=Array.from(new Set(modelos.map(q=>q.z)))
function calcular(normalizar){
 const f=normalizar?num:x=>x
 const fichas=[],coincidencias=[],dudosas=[]
 const forma=(v,b)=>f(v)===b?'simple':f(v)===b+'.076'?'con076':''
 const dudoso=v=>/[?!()]/.test(v)||num(v).split('.').includes('000')
for(const l of raw.trim().split('\n')){
 const [id,linea]=l.split(','),g=[]
 for(const [j,x] of linea.split('-').entries()){
  const m=x.match(/^(999[ht]?)\.(.*)$/)
  for(const v of m?[m[1],m[2]]:[x])g.push({v,k:j+1,n:num(v)})
 }

 for(let i=0;i<g.length;i++){
  const q=g[i],ant=g[i-1]?.v,sig=g[i+1]?.v
  const b=bases.find(z=>q.n===z||q.n===z+'.076')
  if(!b)continue
  const ficha={id,k:q.k,v:q.v,b,forma:forma(q.v,b),ant,sig,antes:barra(sig),despues:barra(ant),impresoAntes:barra(sig)?comun(id,g[i+1].k):null,impresoDespues:barra(ant)?comun(id,g[i-1].k):null}
  if(dudoso(q.v)){dudosas.push(ficha);continue}
  if(!ficha.forma)continue
  fichas.push(ficha)
  for(const m of modelos)if(m.z===b&&ant&&!dudoso(ant)&&f(ant)===f(m.y)){
   let j=i+1
   while(j<g.length&&!dudoso(g[j].v)&&forma(g[j].v,b))j++
   const serie=g.slice(i,j).map(x=>x.v)
   coincidencias.push({id,k:q.k,y:ant,b,serie,con076:serie.some(x=>forma(x,b)==='con076'),siguiente:g[j]?.v})
  }
 }
}
 const cuenta=bases.map(b=>{
  const a=fichas.filter(r=>r.b===b)
  return {b,n:cuantos(a.map(r=>r.forma)),antes:cuantos(a.filter(r=>r.antes).map(r=>r.forma)),
   despues:cuantos(a.filter(r=>r.despues).map(r=>r.forma)),comunesAntes:cuantos(a.filter(r=>r.impresoAntes).map(r=>r.forma)),comunesDespues:cuantos(a.filter(r=>r.impresoDespues).map(r=>r.forma)),dudas:dudosas.filter(x=>x.b===b).length}
 })
 return {cuenta,coincidencias,fichas,dudosas}
}
emitir('basePares.json',{hash,modelos,literal:calcular(false),numerico:calcular(true)})

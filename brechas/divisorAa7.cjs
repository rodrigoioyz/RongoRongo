+'use strict'
// B877. El recuento visual de los calcos es un dato de entrada.
const {tabla,assert}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs')
const {m}=require('./basesAccion.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const pathPng=process.argv.find(t=>t.startsWith('--png='))?.slice(6)
const leer=fs.readFileSync(path.join(__dirname,'lecturaRasgosAa7.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'))
const hash=k=>createHash('sha256').update('B877/'+k).digest('hex')
const D=datos('RRC'),anot=new Map(),cuentas=[],porVoz=[]
for(const serie of ['div','linea']){
 const lista=[]
 for(const {id,y,g} of D){
  if(serie==='div'&&y.flat().some(x=>[285,519].includes(x)))lista.push(...g.filter(t=>['2','2b','f.2b','2b.2b'].includes(t.raw)))
  if(serie==='linea'&&['Aa7','Ab8','Ab5','Br7','Bv11','Bv12','Aa2','Ab6','Ab7'].includes(id))lista.push(...g.filter(t=>t.raw.split('.').includes('4')))
 }
 lista.sort((a,b)=>hash(a.ref).localeCompare(hash(b.ref)))
 const u=leer.filter(t=>t[0]===serie)
 assert.equal(u.length,lista.length)
 for(const [i,t] of lista.entries()){
  const [,n,k,raw,git,v]=u[i]
  assert(n==i+1&&k===t.ref&&m[k].transliteration===raw)
  if(pathPng){
   const b=fs.readFileSync(path.join(pathPng,k[0],k+'.png'))
   assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),git,k)
  }
  anot.set(k,v)
 }
}
const tipos={maharoga:[285],matariki:[519],maitaki:[47,211],inoino:[228,654]}
for(const {id,y,g} of D){
 if(!y.flat().some(x=>[285,519].includes(x)))continue
 const a=g.filter(t=>anot.has(t.ref)&&['2','2b','f.2b','2b.2b'].includes(t.raw))
 for(const [i,w] of y.entries())for(const [tipo,ns] of Object.entries(tipos))if(w.some(x=>ns.includes(x))){
  const ds=a.map(t=>Math.abs(i+1-t.W)),d=Math.min(...ds)
  const l=a.filter((t,j)=>ds[j]===d),v=[...new Set(l.map(t=>anot.get(t.ref)))]
  porVoz.push({id,W:i+1,tipo,voz:glosa(w),dist:d,refs:l.map(t=>t.ref).join('/'),formas:l.map(t=>t.raw).join('/'),rasgo:v.length===1?v[0]:'?'})
 }
}
for(const sub of ['todas','sinAa7'])for(const tipo of Object.keys(tipos))for(const r of [0,1,2,3,4]){
 const a=porVoz.filter(t=>t.tipo===tipo&&(sub==='todas'||t.id!=='Aa7'))
 const b=a.filter(t=>t.dist<=r)
 const n=x=>b.filter(t=>t.rasgo===x).length
 cuentas.push({sub,tipo,r,n:a.length,cerca:b.length,sin:n('0'),divisor:n('1'),doble:n('2'),lateral:n('h'),mixto:n('?')})
}
tabla('divisorVoz',porVoz)
tabla('divisorResumen',cuentas)

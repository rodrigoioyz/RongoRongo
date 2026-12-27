// B109. node baston/entreBarras.js I.csv [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),b=require('./conciliarBarras.json')
const csv=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(csv).digest('hex'),b.sha256)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
const filas=[]
for(const r of csv.trim().split('\n')){
 const [e,s]=r.split(','),id='I'+Number(e.slice(2)),a=s.split('-')
 const comunes=b.coincidencias.filter(t=>t.id===id).sort((x,y)=>x.pos-y.pos)
 for(let i=1;i<comunes.length;i++){
  const l=comunes[i-1],r=comunes[i],k=id+'#'+l.pos+'-'+r.pos
  assert.equal(a[l.pos-1],l.marca)
  assert.equal(a[r.pos-1],r.marca)
  const v=a.slice(l.pos,r.pos-1)
  if(l.marca.includes('.'))v.unshift(l.marca.split('.').slice(1).join('.'))
  const causa=l.impreso+1!==r.impreso||l.csv+1!==r.csv?'otraMarca':
   v.some(w=>/[?!()]/.test(w)||w.includes('000'))?'duda':null
  const datos={k,id,parImpreso:[l.impreso,r.impreso],v,causa}
  if(causa){filas.push(datos);continue}
  assert.ok(v.length&&!v.some(w=>w.includes('999')||!/^[a-zA-Z0-9.:]+$/.test(w)))
  const f=censo(v.flatMap(w=>w.match(/\d{3}/g)??[])),tipos=Object.keys(f)
  filas.push({...datos,f,tipos,dobles:tipos.filter(t=>f[t]>1),n076:f['076']??0})
 }
}
const validas=filas.filter(t=>!t.causa)
function serie(a){
 const presencia=censo(a.flatMap(t=>t.tipos)),rep=censo(a.flatMap(t=>t.dobles))
 const maximo=(c,excl=[])=>{
  const h=Object.keys(c).filter(v=>!excl.includes(v)),n=Math.max(0,...h.map(v=>c[v]))
  return {n,codigos:h.filter(v=>c[v]===n)}
 }
 const testigos=[]
 for(const [i,p] of a.entries())for(const q of a.slice(i+1)){
  if(q.id===p.id)continue
  const comun=p.tipos.filter(z=>q.tipos.includes(z))
  if(!comun.some(z=>z!=='076'))testigos.push({p:p.k,q:q.k,comun,largo:p.v.length+q.v.length})
 }
 return {N:a.length,por076:censo(a.map(t=>t.n076)),universal:Object.keys(presencia).filter(z=>presencia[z]===a.length),
  otro:maximo(presencia,['076']),mejorDoble:maximo(rep),doble076:rep['076']??0,
  sinDoble:a.filter(t=>!t.dobles.length).map(t=>t.k),presencia,rep,
  testigos:testigos.sort((p,q)=>p.largo-q.largo)}
}
const out={sha256:b.sha256,n:filas.length,apartados:censo(filas.filter(q=>q.causa).map(q=>q.causa)),
 todos:serie(validas),con076:serie(validas.filter(t=>t.n076)),uno:serie(validas.filter(t=>t.n076===1)),filas}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./entreBarras.json'));console.log('OK entreBarras')
}else console.log(JSON.stringify(out))

'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const semilla=29012026,N=100,min=20,blancos=[13,110,200]
const red=x=>Math.round(1000000*x)/1000000
let estado=semilla
function barajar(a,k){
 const b=a.slice()
 for(let i=0;i<k;i++){
  estado=(Math.imul(1664525,estado)+1013904223)>>>0
  const j=i+Math.floor(estado/4294967296*(b.length-i))
  ;[b[i],b[j]]=[b[j],b[i]]
 }
 return b.slice(0,k)
}
function corpus(m,copia){
 const occ=[]
 for(const [id,g] of m){
  if((copia==='H'?'PQK':'HQK').includes(id[0]))continue
  const h=g.map(a=>a[0]>0&&a[0]!==999?a[0]:0)
  for(const [i,x] of h.entries())if(x&&(h[i-1]||h[i+1])){
   const c=[]
   if(h[i-1])c.push(-h[i-1])
   if(h[i+1])c.push(h[i+1])
   occ.push({o:id[0],x,c})
  }
 }
 return occ
}
function modelo(r){
 const m=new Map()
 for(const t of r){
  if(!m.has(t.x))m.set(t.x,{x:t.x,lista:[],L:0,R:0,v:new Map()})
  const d=m.get(t.x);d.lista.push(t)
  for(const v of t.c){d[v<0?'L':'R']++;d.v.set(v,(d.v.get(v)||0)+1)}
 }
 return m
}
// En la prueba mezclada, solo el modelo del signo reservado pierde sus k ejemplos.
// Por eso solo se admite como objetivo si aún tiene al menos 20. Los vecinos son rasgos observados.
function puntuar(muestra,objetivo,candidatos,V,retirar){
 const cuenta=new Map();let L=0,R=0
 for(const t of muestra)for(const v of t.c){
  if(v<0)L++;else R++
  cuenta.set(v,(cuenta.get(v)||0)+1)
 }
 const score=d=>{
  const ajustar=retirar&&d===objetivo
  let s=-L*Math.log(d.L-(ajustar?L:0)+.5*V)-R*Math.log(d.R-(ajustar?R:0)+.5*V)
  for(const [v,c] of cuenta){
   const n=(d.v.get(v)||0)-(ajustar?c:0)
   if(n<0)throw Error('fuga de muestra')
   s+=c*Math.log(n+.5)
  }
  return s
 }
 const meta=score(objetivo)
 let delante=0,empates=0
 for(const d of candidatos){
  const dif=score(d)-meta
  if(dif>1e-9)delante++
  else if(Math.abs(dif)<=1e-9)empates++
 }
 assert.ok(empates>0)
 return Math.max(0,Math.min(empates,3-delante))/empates
}
function prueba(occ,k,fuera){
 const base=modelo(occ),V=base.size,casos=[]
 const piezas=fuera?[...new Set(occ.map(t=>t.o))].sort():['*']
 for(const o of piezas){
  const tr=fuera?modelo(occ.filter(t=>t.o!==o)):base
  const te=fuera?modelo(occ.filter(t=>t.o===o)):base
  const cand=[...tr.values()].filter(t=>t.lista.length>=min)
  for(const d of cand){
   const test=te.get(d.x)?.lista||[]
   if(test.length<k||(!fuera&&test.length-k<min))continue
   const veces=test.length===k?1:N
   let s=0
   for(let i=0;i<veces;i++){
    const z=barajar(test,k)
    if(fuera)assert.ok(z.every(t=>t.o===o)&&d.lista.every(t=>t.o!==o))
    s+=puntuar(z,d,cand,V,!fuera)
   }
   casos.push({x:d.x,o,n:cand.length,p:s/veces})
  }
 }
 const porTipo=[...new Set(casos.map(t=>t.x))].map(x=>{
  const a=casos.filter(t=>t.x===x)
  return {x,n:a.length,p:a.reduce((s,t)=>s+t.p,0)/a.length,azar:a.reduce((s,t)=>s+3/t.n,0)/a.length}
 })
 const media=(v,c)=>v.length?red(v.reduce((s,t)=>s+t[c],0)/v.length):null
 return {k,fuera,tipos:porTipo.length,casos:casos.length,top3:media(porTipo,'p'),azar:media(porTipo,'azar'),
  porTipo:porTipo.map(t=>({...t,p:red(t.p),azar:red(t.azar)})),
  casos200:casos.filter(t=>t.x===200).map(t=>({...t,p:red(t.p)}))}
}
function rep(m,copia){
 const occ=corpus(m,copia),freq=modelo(occ)
 const pruebas=[2,5,12].map(k=>{
  const mezcla=prueba(occ,k,false),ajena=prueba(occ,k,true)
  const pares=ajena.porTipo.map(t=>[t,mezcla.porTipo.find(z=>z.x===t.x)])
  assert.ok(pares.every(([a,b])=>!!b))
  const controlMismos=red(pares.reduce((s,[a,b])=>s+b.p,0)/pares.length)
  delete mezcla.porTipo
  delete ajena.porTipo
  return {k,mezcla,ajena,controlMismos,p200:red(pares.find(([a])=>a.x===200)[0].p)}
 })
 return {copia,V:freq.size,ocurrencias:occ.length,
  blancos:blancos.map(x=>({x,n:freq.get(x)?.lista.length||0})),pruebas}
}
salida('recuperacion',{hash,semilla,N,min,resultados:M.map(m=>['H','P'].map(c=>rep(m,c)))})

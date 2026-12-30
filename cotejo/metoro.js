'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const semilla=29122026,N=39,blancos=[1,13,21,27,90,110,200]
const red=x=>Math.round(1e6*x)/1e6
function ordenes(lineas){
 let estado=semilla
 const perm=[]
 for(let n=0;n<N;n++){
  const r=lineas.map((_,i)=>i)
  for(const t of 'ABCE'){
   const ix=r.filter(i=>lineas[i].id[0]===t)
   for(let k=ix.length-1;k>0;k--){
    estado=(Math.imul(1664525,estado)+1013904223)>>>0
    let i=ix[k],j=ix[Math.floor(estado/4294967296*(k+1))]
    ;[r[i],r[j]]=[r[j],r[i]]
   }
  }
  assert.equal(new Set(r).size,r.length)
  perm.push(lineas.map(({id,x},i)=>({id,x,y:lineas[r[i]].y})))
 }
 return perm
}
function ajustar(lineas,V,detalle){
 const freq=new Map(),idx=[]
 const S=Math.max(...lineas.flatMap(l=>l.x))+1
 for(const {x,y} of lineas){
  const a=Int32Array.from([0,...x])
  for(const v of x)freq.set(v,(freq.get(v)||0)+1)
  for(const w of y)idx.push({a,w})
 }
 // Fila 0, signo nulo. Tabla de frecuencias esperadas por signo y expresion.
 let t=new Float64Array(S*V).fill(1),u=new Float64Array(S*V),total=new Float64Array(S)
 const activos=[]
 for(const {a,w} of idx)for(const s of a)if(t[s*V+w]===1){activos.push(s*V+w);t[s*V+w]=2}
 t.fill(0)
 for(const j of activos)t[j]=1
 const r=[]
 for(let iter=1;iter<=20;iter++){
  total.fill(0)
  for(const j of activos)u[j]=0
  for(const {a,w} of idx){
   let z=0
   for(let k=0;k<a.length;k++)z+=t[a[k]*V+w]
   for(let k=0;k<a.length;k++){
    const s=a[k],j=s*V+w,v=t[j]/z
    u[j]+=v
    total[s]+=v
   }
  }
  for(const j of activos)t[j]=u[j]/total[Math.floor(j/V)]
  if(iter!==10&&iter!==20)continue
  let suma=0,n=0,tipos=0
  const casos=[]
  for(const [s,f] of freq){
   if(f<8)continue
   let p=-1,w=-1,sumaP=0
   for(let j=0;j<V;j++){
    sumaP+=t[s*V+j]
    if(t[s*V+j]>p){p=t[s*V+j];w=j}
   }
   assert.ok(Math.abs(sumaP-1)<1e-8)
   n+=f;suma+=f*p;tipos++
   if(detalle&&blancos.includes(s))casos.push({s,f,p:red(p),w})
  }
  r.push({iter,media:red(suma/n),tipos,casos})
 }
 return r
}
function medir(o){
 const dic=new Map()
 const lineas=capa(o).map(({id,g,filas})=>({id,x:g.map(v=>v[0]).filter(s=>s>0&&s!==999),y:filas.map(({voz})=>{
  const k=voz.join('.')
  if(!dic.has(k))dic.set(k,dic.size)
  return dic.get(k)
 })}))
 const V=dic.size,palabras=[...dic.keys()]
 const real=ajustar(lineas,V,true)
 const azar=ordenes(lineas).map(l=>ajustar(l,V,false).map(r=>r.media))
 for(const [i,t] of real.entries()){
  t.control=red(azar.reduce((s,a)=>s+a[i],0)/N)
  t.max=Math.max(...azar.map(a=>a[i]))
  for(const c of t.casos)c.exp=palabras[c.w]
 }
 const fuera=[...'ABCE'].map(tab=>{
  const tr=lineas.filter(l=>l.id[0]!==tab),te=lineas.filter(l=>l.id[0]===tab)
  const modelo=ajustar(tr,V,true)[1]
  return {tab,casos:modelo.casos.map(({s,f,w})=>{
   const tasas=[true,false].map(cond=>{
    const filas=te.filter(l=>l.x.includes(s)===cond)
    return [filas.filter(l=>l.y.includes(w)).length,filas.length]
   })
   return {s,f,exp:palabras[w],tasas}
  })}
 })
 return {lineas:lineas.length,V,signos:lineas.flatMap(l=>l.x).length,expresiones:lineas.flatMap(l=>l.y).length,
  frecuencias:blancos.map(s=>[s,lineas.flatMap(l=>l.x).filter(x=>x===s).length]),real,azar,fuera}
}
salida('metoro',{hash,semilla,N,datos:O.map(medir)})

'use strict'
// B856. Un recitado, cuatro registros gráficos. Protocolo B855.
const {tabla,assert,frac}=require('./base.cjs')
const {D,nombre}=require('./voz062.cjs')
const {series,ed,ok}=require('./tercera003.cjs')
const v=Object.fromEntries(require('fs').readFileSync(__dirname+'/../articulos/metoro/analisis/vocabulario_cotejado.csv','utf8').replace(/^\uFEFF/,'').split(/\r?\n/).map(t=>t.split(',').slice(0,2)))
const glosa=a=>a.map(x=>v[x]??('['+x+']')).join(' ')
const S=Object.fromEntries(ed.map(c=>[c,series(c)]))
const grupos=(id,c)=>S[c].get(nombre(id,c)).filter(t=>t.k===1)
const base=[666,664,491,288,157,487],ext=[...base,121,597,467]
const palabras={tupu:[125],rakau_raau:[666,664],poporo:[288],kihikihi:[123],ika:[169],vegetal:base,amplia:ext}
const cuenta=(a,ns)=>a.filter(x=>ns.includes(x)).length
const filas=D.map(({id,y})=>{
 const freq={}
 for(const c of ed){
  const a=S[c].get(nombre(id,c))
  assert(a?.length,id+c)
  const d=freq[c]={}
  for(const {x} of a)if(ok(x))d[x]=(d[x]||0)+1
 }
 return {id,y,freq,...Object.fromEntries(Object.entries(palabras).map(([k,l])=>[k,cuenta(y.flat(),l)]))}
})
module.exports={filas,S,glosa,grupos}
if(require.main===module){
const menc=[],cv=[],cotas=[],veg=[],lineas=[]
const fijos=[3,4,10,30,31,32,34,35,44,71,76,280,430,431,631]
for(const r of filas){
 const {id,y,tupu,rakau_raau,poporo,kihikihi,ika,vegetal,amplia}=r
 y.forEach((a,i)=>a.forEach((z,j)=>{
  if([125,598,199,687].includes(z))menc.push({id,W:i+1,pos:j+1,forma:v[z],antes:glosa(y[i-1]||[]),segmento:glosa(a),despues:glosa(y[i+1]||[])})
 }))
 const d={id,tupu,rakau_raau,poporo,kihikihi,ika,vegetal,amplia}
 for(const c of ed)for(const x of fijos)d[c+'_'+x]=r.freq[c][x]||0
 lineas.push(d)
}
assert(filas.length===83&&filas.filter(t=>t.tupu).length===29&&menc.filter(t=>t.forma==='tupu').length===51,'M22')
const medir=(L,c,w,x)=>{
 let vp=0,fp=0,vn=0,fn=0,techo=0,menciones=0
 for(const r of L){
  const n=r.freq[c][x]||0
  if(r[w]){if(n)vp++;else fn++}else if(n)fp++;else vn++
  menciones+=r[w];techo+=Math.min(n,r[w])
 }
 const p=vp+fn,q=fp+vn
 return {x,vp,fn,fp,vn,menciones,techo,faltan:menciones-techo,Jnum:vp*q-fp*p,media:frac(vp*q+vn*p,2*p*q)}
}
const orden=(L,c,w)=>[...new Set(L.flatMap(r=>Object.keys(r.freq[c]).map(Number)))].map(x=>medir(L,c,w,x)).sort((a,b)=>b.Jnum-a.Jnum||b.vp-a.vp||a.x-b.x)
for(const c of ed)for(const muestra of ['todas','sin_kihikihi']){
 const L=filas.filter(r=>muestra==='todas'||!r.kihikihi)
 const lista=orden(L,c,'tupu')
 for(const x of new Set([...lista.map(t=>t.x),...fijos]))
  cotas.push({c,muestra,candidatos:lista.length,rango:lista.findIndex(t=>t.x===x)+1,...medir(L,c,'tupu',x)})
 for(const w of ['vegetal','amplia'])for(const x of [30,31,32,34,35]){
  const {vp,fn,fp,vn}=medir(L,c,w,x)
  veg.push({c,muestra,w,x,vp,fp,fn,vn,con:frac(vp,vp+fp),sin:frac(fn,fn+vn)})
 }
 for(const w of ['tupu','rakau_raau','poporo','kihikihi','ika']){
  if(w==='kihikihi'&&muestra!=='todas')continue
  const tot={vp:0,fn:0,fp:0,vn:0}
  for(const pieza of 'ABCE'){
   const train=L.filter(r=>r.id[0]!==pieza),test=L.filter(r=>r.id[0]===pieza)
   const win=orden(train,c,w)[0]
   assert(win.media!=='NA','Una sola clase en entrenamiento')
   const {vp,fn,fp,vn,media}=medir(test,c,w,win.x)
   cv.push({c,muestra,w,reserva:pieza,x:win.x,ajuste:win.media,vp,fn,fp,vn,media})
   for(const k in tot)tot[k]+=({vp,fn,fp,vn})[k]
  }
  const {vp,fn,fp,vn}=tot,p=vp+fn,q=fp+vn
  assert(p+q===L.length,'Cobertura')
  cv.push({c,muestra,w,reserva:'total',x:'varios',ajuste:'-',...tot,media:frac(vp*q+vn*p,2*p*q)})
 }
}
tabla('tupuMenciones',menc)
tabla('tupuLineas',lineas)
for(const c of ed)tabla('tupuLimites'+c,cotas.filter(t=>t.c===c))
tabla('tupuReserva',cv)
tabla('tupuVegetal',veg)
}

'use strict'
const {T,externa,indice,ventanas,loc,tabla,frac,assert}=require('./base.cjs')
function vetar(train,test){
 const veto=new Set(),d=indice(test,6)
 for(const {a} of train)ventanas(a,6,(k,i)=>{
  if(d.has(k))for(const t of a.slice(i,i+6))veto.add(loc(t))
 })
 return veto
}
function* bordes(tramos,veto=new Set()){
 for(const {a} of tramos)for(let i=1;i<a.length;i++){
  const l=a[i-1],r=a[i]
  if(veto.has(loc(l))||veto.has(loc(r)))continue
  yield {l,r,k:l.x+'-'+r.x,y:+(l.g===r.g)}
 }
}
function ajustar(train,veto){
 const pares=new Map(),lados=[new Map(),new Map()],todo={n:0,s:0}
 for(const {l,r,k,y} of bordes(train,veto)){
  todo.n++;todo.s+=y
  for(const [m,c] of [[pares,k],[lados[0],l.x],[lados[1],r.x]]){
   if(!m.has(c))m.set(c,{n:0,s:0})
   const h=m.get(c);h.n++;h.s+=y
  }
 }
 const p=todo.s/todo.n
 const prob=({n=0,s=0}={})=>(s+2*p)/(n+2)
 return {n:todo.n,p,predecir:({l,r,k})=>{
  const a=pares.get(k)
  return {par:prob(a),constante:p,marginal:(prob(lados[0].get(l.x))+prob(lados[1].get(r.x)))/2,
   veces:a?.n||0,unidos:a?.s||0}
 }}
}
const detalle=process.argv.includes('--detalle')
const filas=[],sintesis=[],ejemplos=[]
if(detalle)console.log('prueba\tunidad\tinicio\tfin\treal\tpar\tconstante\tmarginal\tn')
function evaluar(prueba,unidad,modelo,veto,test){
 let n=0,s=0,u=0,v=0,fp=0,fn=0,fp0=0,fn0=0,b=0,c=0,m=0
 for(const x of bordes(test)){
  const {l,r,k,y}=x,{par,constante,marginal,veces,unidos}=modelo.predecir(x)
  if(detalle)console.log([prueba,unidad,loc(l),loc(r),y,par,constante,marginal,veces].join('\t'))
  n++;s+=y;b+=(par-y)**2;c+=(constante-y)**2;m+=(marginal-y)**2
  const junta=par>0.5
  if(!veces){u++;v+=y;fp0+=+(junta&&!y);fn0+=+(!junta&&y)}
  else {fp+=+(junta&&!y);fn+=+(!junta&&y)}
  if(['sinCruce','sinAmbas','sinFormula'].includes(prueba)&&['Ab2','Qr8','Qv4'].includes(l.id)&&
    ['306-3','3-28','28-95','95-300','95-73','300-74','74-21','21-1','73-1','380-1','73-380'].includes(k))
   ejemplos.push({prueba,unidad,inicio:loc(l),fin:loc(r),formas:l.f+'-'+r.f,union:y,veces,unidos,
    estimacion:veces?frac(par,1):'abstencion',marginal:frac(marginal,1)})
 }
 const row={prueba,unidad,posicionesVetadas:veto.size,entrenamiento:modelo.n,n,uniones:s,
  sinPar:u,sinParUniones:v,falsaUnion:fp,falsaSeparacion:fn,falsaUnionRespaldo:fp0,falsaSeparacionRespaldo:fn0,
  par:frac(b,n),constante:frac(c,n),marginal:frac(m,n),gana:n?+(b<c&&b<m):'NA'}
 filas.push(row)
 return n?{n,u,b:b/n,c:c/n,m:m/n,gana:row.gana}:null
}
function resumen(prueba,datos){
 const f=datos.filter(Boolean),s=k=>f.reduce((sum,v)=>sum+v[k],0),p=f.length
 sintesis.push({prueba,unidades:p,pares:s('n'),sinPar:s('u'),par:frac(s('b'),p),constante:frac(s('c'),p),
  marginal:frac(s('m'),p),gana:s('gana'),supera:+(s('b')<s('c')&&s('b')<s('m')&&s('gana')>p/2)})
}
for(const prueba of ['familia','sinCruce']){
 const datos=[]
 for(const f of [...new Set(T.tramos.map(r=>r.f))].sort()){
  const train=T.tramos.filter(r=>r.f!==f),test=T.tramos.filter(r=>r.f===f)
  const veto=prueba==='familia'?new Set():vetar(train,test)
  assert(!test.some(r=>r.a.some(t=>veto.has(loc(t)))))
  datos.push(evaluar(prueba,f,ajustar(train,veto),veto,test))
 }
 resumen(prueba,datos)
}
const veto=vetar(T.tramos,externa.tramos),modelo=ajustar(T.tramos,veto)
resumen('D2extra',Object.keys(externa.piezas).sort().map(o=>
 evaluar('D2extra',o,modelo,veto,externa.piezas[o].runs)))
assert.equal(filas.length,32)
tabla('union',filas)
tabla('resumenUnion',sintesis)
// Controles locales adicionales después del análisis previsto, sin promediar con él.
const test=T.tramos.filter(r=>['A','HPQ'].includes(r.f)),otros=T.tramos.filter(r=>!['A','HPQ'].includes(r.f))
const excl=vetar(otros,test)
evaluar('sinAmbas','AHPQ',ajustar(otros,excl),excl,test)
for(const {a} of otros)ventanas(a,4,(k,i)=>{
 if(k==='306.3.28.95')for(const t of a.slice(i,i+4))excl.add(loc(t))
})
evaluar('sinFormula','AHPQ',ajustar(otros,excl),excl,test)
tabla('casosUnion',ejemplos)

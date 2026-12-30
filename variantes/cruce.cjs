'use strict'
// B634, pasos 4–5. node variantes/cruce.cjs ../revision/fuentes [--sitios]
const assert=require('node:assert/strict')
const {lineas,todos,agrupar,tabla,tsv,tres}=require('./literal.cjs')
const {D1,D2}=require('../segmentacion/matrices.cjs')
const numero=x=>[0,128,999].includes(Math.abs(x))?0:Math.abs(x)
const base=t=>t?numero(t.num):0
const pares=new Map(todos.map(t=>[t.ref,{d1:null,d2:null}]))
assert.equal(pares.size,todos.length)

// El filtrado se usa solamente para elegir el renglón. Para localizar
// el centro se vuelve a la secuencia original, con todas sus interrupciones.
function preparar({id,o,seq}){
 const serie=seq.map(base).filter(Boolean)
 const claves=new Map(),indice=new Map()
 for(let i=2;i+2<seq.length;i++){
  const v=[i-2,i-1,i+1,i+2].map(j=>base(seq[j]))
  if(!v.every(Boolean))continue
  const clave=v.join('.')
  // También compiten las ventanas con centro desconocido.
  claves.set(clave,claves.has(clave)?null:i)
  indice.set(i,clave)
 }
 return {id,o,seq,serie,claves,indice}
}
const T=lineas.map(preparar)
function convertir([id,grupos]){
 const seq=grupos.flatMap((a,j)=>a.map((n,k)=>({id,g:j+1,k:k+1,num:numero(n)})))
 return preparar({id,o:id[0],seq})
}
function lcs(a,b){
 const r=new Uint16Array(b.length+1)
 for(const x of a){
  let diag=0
  for(let j=1;j<=b.length;j++){
   const prev=r[j]
   r[j]=x===b[j-1]?diag+1:Math.max(r[j-1],prev)
   diag=prev
  }
 }
 return r[b.length]
}
function comparar(t,d){
 const n=t.serie.length,m=d.serie.length,k=lcs(t.serie,d.serie)
 return {t,d,n,m,k,a:2*k,b:n+m||1}
}
// Fracciones sin redondear para decidir todos los umbrales.
const orden=(p,q)=>q.a*p.b-p.a*q.b
const margen=(p,q)=>!q||10*(p.a*q.b-q.a*p.b)>=p.b*q.b
const valor=p=>p?+(p.a/p.b).toFixed(6):null
const limites=(seq,i)=>[i-2,i-1,i,i+1].map(j=>+(seq[j].g!==seq[j+1].g)).join('')
const ubicacion=t=>t.id+'#'+t.g+'.'+t.k
const datos=new Map(todos.map(t=>[t.ref,{ref:t.ref,forma:t.forma}]))
function cruzar(m,ed){
 const D=m.map(convertir)
 const candidatos=T.flatMap(t=>D.filter(d=>d.o===t.o).map(d=>comparar(t,d)))
 const porT=agrupar(candidatos,p=>p.t),porD=agrupar(candidatos,p=>p.d)
 for(const a of [...porT.values(),...porD.values()])a.sort(orden)
 const filas=[],usadas=new Set(),cambios=[],estados=[]
 for(const t of T){
  const [p,rd]=porT.get(t)
  const {d,n,m,k}=p,rt=porD.get(d).find(v=>v!==p)
  const fallos=[]
  if(k<8)fallos.push('lcs')
  if(10*p.a<7*p.b)fallos.push('similitud')
  if(!margen(p,rd))fallos.push('margenD')
  if(!margen(p,rt))fallos.push('margenT')
  filas.push([t.id,d.id,n,m,k,valor(p),rd?.d.id,valor(rd),rt?.t.id,valor(rt),fallos.join('+')||'aceptada'])
  if(!fallos.length){
   assert(!usadas.has(d))
   usadas.add(d)
  }
  for(const [i,c] of t.seq.entries()){
   if(!c)continue
   const fila=datos.get(c.ref),clave=t.indice.get(i),j=d.claves.get(clave)
   let estado=!base(c)?'excluido128':fallos.length?'lineaDescartada':!clave?'sinCuatroVecinos':
    t.claves.get(clave)!==i?'ambiguaT':j===undefined?'sinClaveD':j===null?'ambiguaD':null
   if(!estado){
    const u=d.seq[j],lt=limites(t.seq,i),ld=limites(d.seq,j)
    const mismaParticion=lt===ld
    pares.get(c.ref)[ed]={...u,mismaParticion}
    fila.limitesT=lt
    fila[ed]=ubicacion(u)
    fila[ed+'Base']=tres(u.num)
    fila[ed+'Limites']=ld
    estado=!u.num?'desconocido':c.num===u.num?'igual':'distinto'
    if(estado==='distinto')cambios.push([c.ref,c.forma,ubicacion(u),tres(u.num),lt,ld])
   }
   fila[ed+'Estado']=estado
   estados.push({o:t.o,estado,misma:pares.get(c.ref)[ed]?.mismaParticion})
  }
 }
 assert.equal(estados.length,todos.length)
 const sinPareja=D.filter(d=>!usadas.has(d)).map(d=>{
  const [p,q]=porD.get(d)||[]
  return [d.id,d.serie.length,p?.t.id,valor(p),q?.t.id,valor(q)]
 })
 return {lineasT:T.length,lineasD:D.length,aceptadas:usadas.size,descartesT:tabla(filas.filter(r=>r[10]!=='aceptada'),r=>r[10]),
  centros:tabla(estados,v=>v.estado),mismaParticion:tabla(estados.filter(v=>v.misma),v=>v.estado),
  distintaParticion:tabla(estados.filter(v=>v.misma===false),v=>v.estado),
  porPieza:Object.fromEntries([...agrupar(estados,v=>v.o)].map(([o,a])=>[o,tabla(a,v=>v.estado)])),
  filas,sinPareja,cambios}
}
const resumen={
 columnas:{filas:['T','D','nT','nD','lcs','similitud','rivalD','similitudRivalD','rivalT','similitudRivalT','estado'],
  sinPareja:['D','nD','mejorT','similitud','rivalT','similitudRivalT'],
  cambios:['T','forma','D','base','limitesT','limitesD']},
 d1:cruzar(D1,'d1'),d2:cruzar(D2,'d2')}
if(require.main===module){
 if(process.argv.includes('--sitios'))console.log(tsv(['ref','forma','limitesT','d1','d1Base','d1Limites','d1Estado',
  'd2','d2Base','d2Limites','d2Estado'],[...datos.values()]))
 else if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(resumen)),require('./cruce.json'))
  console.log('OK cruce')
 }else console.log(JSON.stringify(resumen))
}
module.exports={pares}

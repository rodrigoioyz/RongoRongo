'use strict'
// B1033–B1035. node brechas/marcos86.cjs cotejo [--verificar]
const {datos,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,clase,pos}=require('./intervalos85.cjs')
const {val,familia}=require('./basesAccion.cjs')
const pares=new Set(['Hv9-014','Hv9-015','Pv10-026','Pv10-027'])
for(const k of pares)assert.equal(val(k),'3')
const central=f=>f==='3'||f==='3u'
const normal=(f,n)=>n||num(f)==='3'?num(f):f
function* segmentos(permitir,fuera){
 for(const L of datos.RRC){
  if(fuera.includes(L[0].id[0]))continue
  let v=[]
  for(const t of L){
   if(!permitir&&pares.has(t.ref)){
    if(v.length)yield continuo(v)
    v=[]
   }else v.push(t)
  }
  if(v.length)yield continuo(v)
 }
}
const detalle=[],resumen=[]
function medir(d,numerico,permitir,fuera){
 const opciones={d,numerico,permitir,fuera},candidatos=[]
 for(const s of segmentos(permitir,fuera))for(let i=d;i+d<s.length;i++){
  const t=s[i]
  if(!central(t.f))continue
  const a=s.slice(i-d,i).map(v=>normal(v.f,numerico)),b=s.slice(i+1,i+d+1).map(v=>normal(v.f,numerico))
  if(new Set(a.concat(b)).size<(d===1?2:3))continue
  candidatos.push({...t,clave:a.join(' ')+' _ '+b.join(' ')})
 }
 const r={...opciones,elegibles3:0,elegibles3u:0,marcos:0,solo3:0,solo3u:0,mixtos:0,entre:0,entre3u:0,entreMixtos:0}
 for(const t of candidatos)r['elegibles'+t.f]++
 for(const [clave,L] of agrupar(candidatos,t=>t.clave)){
  const w=unicos(L)
  if(w.length<2)continue
  const tipo=w.every(t=>t.f===w[0].f)?'solo'+w[0].f:'mixtos',entre=+(familias(w)>1)
  r.marcos++;r[tipo]++;r.entre+=entre;r.entre3u+=entre*+(tipo==='solo3u');r.entreMixtos+=entre*+(tipo==='mixtos')
  if(!numerico&&!permitir&&fuera==='-')detalle.push({d,clave,tipo,entre,centros:unir(w,pos),
   grupos:unir(w,t=>val(t.ref)),posiciones:unir(w,clase),familias:unir(w,t=>familia(t.id)),
   descartados:unir(L.filter(t=>!w.includes(t)),pos)||'-'})
 }
 assert.equal(r.marcos,r.solo3+r.solo3u+r.mixtos)
 resumen.push(r)
}
const bases=[],predicciones=[],rendimiento=[]
const contar=(a,f)=>a.filter(t=>t.f===f).length
function porBase(numerico){
 const muestra=[]
 for(const t of datos.RRC.flat()){
  const f=t.a.at(-1),b=t.a.slice(0,-1)
  if(b.length&&central(f)&&!b.some(x=>num(x)==='3'))muestra.push({...t,f,base:b.map(x=>normal(x,numerico)).join('.'),fam:familia(t.id)})
 }
 for(const [base,L] of agrupar(muestra,t=>t.base)){
  const piezas=agrupar(L,t=>t.id[0]),ambas=[...piezas].filter(([o,v])=>v.some(t=>t.f==='3')&&v.some(t=>t.f==='3u')).map(([o])=>o)
  bases.push({numerico,base,n3:contar(L,'3'),n3u:contar(L,'3u'),piezas:piezas.size,familias:familias(L),
   ambasEn:ambas.join(' ')||'-',registros:unir(L,t=>t.ref+'='+t.raw)})
  for(const t of L){
   const resto=L.filter(z=>z.fam!==t.fam),n3=contar(resto,'3'),n3u=contar(resto,'3u')
   const pred=n3>n3u?'3':n3<n3u?'3u':n3?'empate':'sinBase'
   predicciones.push({numerico,base,grupo:t.ref,real:t.f,fuera:t.fam,n3,n3u,pred,acierto:central(pred)?+(pred===t.f):'-'})
  }
 }
 const pv=predicciones.filter(t=>t.numerico===numerico)
 assert.equal(pv.length,muestra.length)
 for(const [fuera,L] of [['todas',pv],...agrupar(pv,t=>t.fuera)])for(const real of ['ambas','3','3u']){
  const w=real==='ambas'?L:L.filter(t=>t.real===real)
  if(!w.length)continue
  const revisar=w.filter(t=>central(t.pred)),aciertos=revisar.filter(t=>t.acierto===1).length
  const r={numerico,fuera,real,total:w.length,sinBase:w.filter(t=>t.pred==='sinBase').length,
   empates:w.filter(t=>t.pred==='empate').length,predicciones:revisar.length,aciertos,errores:revisar.length-aciertos}
  assert.equal(r.total,r.sinBase+r.empates+r.predicciones)
  rendimiento.push(r)
 }
}
if(require.main===module){
 for(const d of [2,1,3])for(const n of [0,1])for(const p of [0,1])for(const f of ['-','HPQ','GK','HPQGK'])medir(d,n,p,f)
 for(const n of [0,1])porBase(n)
 tabla('orientacion86',resumen);tabla('paralelos86',detalle);tabla('bases86',bases)
 tabla('pronostico86',predicciones);tabla('aciertos86',rendimiento)
 console.log(resumen[0],rendimiento[0])
}
module.exports={pares,central,normal,segmentos}

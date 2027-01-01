'use strict'
// B919. Se compite por una sola voz por candidato sin entregar la palabra al alineador.
const {tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {datos}=require('./cierresIhe.cjs')
const {opciones}=require('./eleccionPoste.cjs')
const {a}=require('./calcosMoko.cjs')
function etiqueta(w){
 const s=glosa(w)
 if(/\btau moko\b/.test(s))return 'tau'
 if(/\btagata moko\b/.test(s))return 'tagata'
 if(/\bmoko\b/.test(s))return 'moko'
 if(/\brima (ki|i) ruga\b/.test(s))return 'ruga'
 return '-'
}
const lineas=datos('RRC').map(({id,y,g})=>({id,y,g,L:g.flatMap(t=>{
 const q=a.find(z=>z.ref===t.ref)
 return q?[{...t,...q}]:[]
}),W:y.flatMap((w,i)=>etiqueta(w)!=='-'?[i+1]:[])}))
const filtros={todo:id=>true,sinSerie:id=>!['Ca10','Ca11','Ca12'].includes(id),sinC:id=>!id.startsWith('C'),
 ...Object.fromEntries([...'ABCE'].map(c=>[c,id=>id[0]===c]))}
module.exports={etiqueta,lineas}
if(require.main===module){
 const R=[],pares=[],faltan=[]
 for(const r of [0,1,2,3]){
  const B=[]
  for(const {id,y,L,W} of lineas){
   const sol=opciones(L.map(t=>t.W),W,r)
   for(const [i,t] of L.entries()){
    const ws=sol.map(u=>u.find(q=>q[0]===i)?.[1]||0)
    const tipos=[...new Set(ws.map(j=>j?etiqueta(y[j-1]):'-'))]
    const tipo=tipos.length===1?tipos[0]:'empate'
    B.push({id,p:t.piernas,tipo})
    if(r===2)pares.push({id,ref:t.ref,raw:t.raw,p:t.piernas,centro:t.W,W:[...new Set(ws)].join(' '),tipo,opciones:sol.length,
     texto:[...new Set(ws.map(j=>j?glosa(y[j-1]):'-'))].join(' / ')})
   }
   if(r===2)for(const j of W){
    const refs=sol.map(u=>u.find(q=>q[1]===j)).map(v=>v?L[v[0]].ref:'-')
    faltan.push({id,W:j,tipo:etiqueta(y[j-1]),texto:glosa(y[j-1]),posibles:[...new Set(refs)].join(' ')})
   }
  }
  for(const [zona,f] of Object.entries(filtros))for(const p of ['J','X','U']){
   const l=B.filter(t=>t.p===p&&f(t.id))
   const freq=tipo=>l.filter(t=>t.tipo===tipo).length
   const voz=lineas.filter(q=>f(q.id)).flatMap(q=>q.W.map(j=>etiqueta(q.y[j-1])))
   const F=tipo=>voz.filter(v=>v===tipo).length
   R.push({r,zona,p,n:l.length,moko:freq('moko'),tagata:freq('tagata'),tau:freq('tau'),ruga:freq('ruga'),sin:freq('-'),empates:freq('empate'),
    totalMoko:F('moko'),totalTagata:F('tagata'),totalTau:F('tau'),totalRuga:F('ruga')})
  }
 }
 assert(pares.length===42)
 tabla('vozMoko',pares)
 tabla('mencionesMoko',faltan)
 tabla('coberturaMoko',R)
}

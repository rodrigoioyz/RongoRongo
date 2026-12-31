'use strict'
// B905. Mantener una única traslación de W en cada tríada. No ajustar cada dibujo por separado.
const {tabla}=require('./base.cjs')
const {serie}=require('./crucePoste.cjs')
const {voz}=require('./eleccionPoste.cjs')
const {glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const H=[],P=[],A=[],R=[],B=[]
for(const c of ['T','D1','D2','RRC']){
 const M=serie(c)
 for(const {id,y,L,g} of M){
  const pos=y.flatMap((w,i)=>voz(w)?[i+1]:[])
  const at=w=>palabras(w).some(s=>['rutu','rutua','pahu'].includes(s))
  const mano=t=>c==='RRC'?t.raw==='4a.6':t.x===73&&t.xs[1]===6
  const F=L.filter(mano)
  if(id==='Bv10'){
   const grupos=g.filter(t=>t.g>=34&&t.g<=42)
   const anclas=y.flatMap((w,j)=>palabras(w).includes('rei')&&j+grupos.length<=y.length?[j]:[])
   for(const j of anclas)for(const [k,t] of grupos.entries())B.push({c,ancla:j+1,G:t.g,ref:t.ref,forma:t.raw,W:j+k+1,segmento:glosa(y[j+k])})
  }
  for(let j=0;j<y.length;j++)if(at(y[j])){
   const z=F.filter(t=>Math.abs(t.W-j-1)<=2)
   P.push({c,id,W:j+1,texto:glosa(y[j]),sigue:glosa(y[j+1]||[]),cerca:z.map(t=>t.ref).join(' ')||'-',desvio:z.map(t=>j+1-t.W).join(' ')||'-'})
  }
  for(const t of F){
   const context=d=>y.flatMap((w,j)=>Math.abs(j+1-t.W)<=d&&at(w)?[j+1]:[])
   A.push({c,id,ref:t.ref,centro:t.W,segmento:glosa(y[t.W-1]),percusion:context(2).join(' ')||'-'})
  }
  for(let i=0;i+2<L.length;i++){
   const tr=L.slice(i,i+3),d=tr.map(t=>t.W-tr[0].W)
   const sol=pos.filter(j=>d.every(k=>pos.includes(j+k)))
   const en=M.flatMap(m=>{
    const u=m.y.flatMap((w,i)=>voz(w)?[i+1]:[])
    return u.filter(j=>d.every(k=>u.includes(j+k))).map(j=>m.id+'#'+j)
   })
   H.push({c,id,refs:tr.map(t=>t.ref).join(' '),centros:tr.map(t=>t.W).join(' '),intervalos:[d[1],d[2]-d[1]].join(' '),solucionesCorpus:en.join(' ')||'-',
    desvioLocal:sol.map(j=>j-tr[0].W).join(' ')||'-',palabras:sol.map(j=>d.map(k=>voz(y[j+k-1])).join(' ')).join(' / ')||'-'})
  }
 }
 for(const {id,g,y} of M)for(let j=0;j+1<y.length;j++){
  const p=palabras(y[j]),q=palabras(y[j+1])
  if(!p.includes('pahu')||!q.includes('rima')||!q.includes('oho'))continue
  const ant=g.filter(t=>t.W<=j+1).at(-1),sig=g.find(t=>t.W>=j+2)
  R.push({c,id,primero:j+1,segundo:j+2,izq:ant?.raw||'-',der:sig?.raw||'-',vecinos:g.filter(t=>Math.abs(t.W-(j+1.5))<=2).map(t=>t.g+'='+t.raw).join(' ')})
 }
}
tabla('triadasPoste',H)
tabla('alrededorPahu',P)
tabla('todos073',A)
tabla('paresPahu',R)
tabla('antesBv10',B)

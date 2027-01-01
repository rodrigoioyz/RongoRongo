'use strict'
// B936. El filtro de igualdad no inspecciona el contenido de ninguno de los dos centros.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{S,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs'),{barra}=require('./matrizTrama.cjs')
const vis=["Bb8-029","Bb8-030","Bb8-031","Cv6-027","Cv6-028","Cv6-029","Cv6-030","Ar2-059","Ar2-061","Ar2-068","Ar2-070","Ev8-005","Nr3-013","Nr3-014","Nr3-015","Nr3-016","Nr3-017","Nr3-018","Nr3-019","Bb5-008","Bb5-012","Bb6-021","Bb6-025","Bb4-022"]
const lineas=[],res=[],vere=[],centros=[]
for(const c of ed){
 const D=datos(c)
 for(const {id,y,g}of D){
  const A=g.filter((t,j)=>j&&j+1<g.length&&g[j-1].corte===g[j+1].corte&&g[j-1].raw===g[j+1].raw&&g[j-1].xs.some(x=>x>0))
  const B=y.flatMap((w,j)=>j&&j+1<y.length&&y[j-1].length&&glosa(y[j-1])&&y[j-1].join(',')===y[j+1].join(',')?[j+1]:[])
  for(const t of A){
   const J=B.filter(u=>Math.abs(u-t.W)<=2),j=g.indexOf(t)
   const b=barra(t,c)
   if(J.length||b)for(const u of J.length?J:[0]){
    const I=u?A.filter(v=>Math.abs(u-v.W)<=2):[]
    const unica=+(J.length===1&&I.length===1)
    lineas.push({c,id,ref:t.ref,extG:g[j-1].raw,raw:t.raw,sup:b||'-',centro:t.W,W:u||'-',extW:u?glosa(y[u-2]):'-',interior:u?glosa(y[u-1]):'-',nW:J.length,nG:I.length,unica})
   }
  }
  for(const [j,w]of y.entries())if(glosa(w).includes('vere ki te henua')){
   const V=g.filter(t=>Math.abs(j+1-t.W)<=2)
   vere.push({c,id,W:j+1,texto:glosa(w),grupos:V.map(t=>t.g+'='+t.raw).join(' '),otraRima:[-1,1].filter(k=>y[j+k]?.includes(70)).join('/')||'-'})
  }
  if(c==='RRC'&&id==='Cb6')assert.equal(g.at(-1).ref,'Cv6-031')
  if(c==='RRC'&&['Cb6','Ca9','Aa6'].includes(id))for(const t of g.filter(t=>barra(t,c)==='X')){
   const j=g.indexOf(t)
   centros.push({id,ref:t.ref,raw:t.raw,centro:t.W,restoG:g.length-j-1,restoW:y.length-t.W,vecinos:g.slice(j-3,j+4).map(q=>q.raw).join(' '),voces:y.slice(t.W-4,t.W+3).map(q=>glosa(q)).join(' / ')})
  }
 }
 for(const b of ['L','M','todos']){
  const a=lineas.filter(t=>t.c===c&&t.unica&&(b==='todos'||(b==='M'?['11','X','P'].includes(t.sup):t.sup==='L')))
  res.push({c,b,n:a.length,conH:a.filter(t=>/\b[fh]enua\b/.test(t.interior)).length,conKiTeH:a.filter(t=>/\bki te [fh]enua\b/.test(t.interior)).length})
 }
}
tabla('calcosBordes',vis.map(ref=>({ref,raw:S.RRC.get(ref.split('-')[0]).find(t=>t.ref===ref).raw,git:git(imagen(ref))})))
tabla('dosBordesTrama',lineas)
tabla('unicosTrama',res)
tabla('vereTrama',vere)
tabla('crucesTrama',centros)

'use strict'
// B870. Selección retrospectiva. Primero localizar 008.008 en Aa7 y después ampliar a todas las líneas.
const {tabla,assert}=require('./base.cjs')
const {filas,glosa,S}=require('./tupu.cjs')
const {orden,numeros}=require('./numeroLocal.cjs')
const {ed}=require('./tercera003.cjs')
const maitaki=w=>!!(w?.includes(47)||w?.includes(211))
const estrella=(t,c)=>c==='RRC'?t.raw==='8.8':t.x===80&&t.n===1
const izq=(t,c)=>!!t&&(c==='RRC'?['2b','f.2b','2b.f','2b.2b'].includes(t.raw):t.xs.every(x=>[2,20].includes(x)))
const prev=(a,i,c)=>{
 let j=i
 while(izq(a[j-1],c)&&a[j-1].corte===a[i].corte)j--
 return a.slice(j,i)
}
const anclas=[],rondas=[],dobles=[],voz=[],otros=[]
for(const {id,y} of filas){
 const M=y.flatMap((w,i)=>maitaki(w)?[i]:[])
 for(const [i,w] of y.entries())if(w.includes(285))
  voz.push({id,W:i+1,maitaki_previo:+maitaki(y[i-1]),antes:glosa(y[i-1]||[]),voz:glosa(w),despues:glosa(y[i+1]||[])})
 for(const c of ed){
  const a=orden(id,c)
  const h=a.flatMap((t,i)=>estrella(t,c)?[i]:[])
  const v=y.flatMap((w,i)=>w.includes(370)&&(w.includes(184)||w.includes(427))?[i]:[])
  if(id==='Aa7')assert(h.length===6&&v.length===6,'anclas Aa7')
  for(const [k,i] of h.entries()){
   const u=prev(a,i,c)
   if(id!=='Aa7')continue
   const j=v[k],q=+(y[j-1].includes(285))
   anclas.push({c,k:k+1,id,previo:u.map(t=>t.raw).join(' '),grupos:u.length,G:a[i].g,ancla:a[i].raw,siguiente:a[i+1]?.raw||'',W:j+1,menos2:glosa(y[j-2]),menos1:glosa(y[j-1]),centro:glosa(y[j]),mas1:glosa(y[j+1]),maharoga:q,ihe_siguiente:y[j+1].filter(z=>z===95).length})
  }
  for(let i=0;i<a.length;){
   if(!izq(a[i],c)){i++;continue}
   let j=i+1
   while(izq(a[j],c)&&a[j].corte===a[i].corte)j++
   const b=a.slice(i,j)
   const total=b.reduce((s,t)=>s+(c==='RRC'?(t.raw==='2b.2b'?2:1):t.n),0)
   if(total===2){
    const W=Math.floor((i+j)*y.length/(2*a.length))+1
    const proximos=M.map(k=>({k,d:Math.abs(k+1-W)})).sort((x,z)=>x.d-z.d||x.k-z.k)
    const p=proximos[0],k=p?.k
    dobles.push({c,id,G:b.map(t=>t.g).join('/'),raw:b.map(t=>t.raw).join(' '),grupos:j-i,estrella:+!!(a[j]&&estrella(a[j],c)),centro:W,maitaki:p?k+1:'',d:p?.d??'-',empate:+!!(p&&p.d===proximos[1]?.d),texto:p?glosa(y[k]):'',dos:p?+numeros(y[k]).includes(2):'',siguiente:p?glosa(y[k+1]||[]):'',maharoga:p?+!!y[k+1]?.includes(285):''})
   }
   i=j
  }
 }
}
for(const c of ed)for(const sub of ['Aa7','otras'])for(const radio of [0,1,2,3])for(const n of [1,2]){
 const L=dobles.filter(t=>t.c===c&&t.grupos===n&&(t.id==='Aa7')===(sub==='Aa7'))
 const V=L.filter(t=>t.d<=radio&&!t.empate)
 const U=new Set(V.map(t=>t.id+'#'+t.maitaki))
 rondas.push({c,sub,radio,grupos:n,total:L.length,cercanos:V.length,W_distintos:U.size,maharoga:V.filter(t=>t.maharoga).length,dos:V.filter(t=>t.dos).length})
}
for(const [id,L] of S.RRC){
 const a=L.filter(t=>t.k===1).map(t=>({...t,corte:0}))
 for(const [i,t] of a.entries())if(estrella(t,'RRC')){
  const u=prev(a,i,'RRC')
  otros.push({id,ref:t.ref,grupos:u.length,previo:u.map(z=>z.raw).join(' '),forma:t.raw,siguiente:a[i+1]?.raw||''})
 }
}
tabla('maharogaAnclas',anclas)
tabla('maharogaSeries',dobles)
tabla('maharogaRadios',rondas)
tabla('maharogaVoz',voz)
tabla('maharogaOtros',otros)

'use strict'
// B984. Comparar distribución de formas simples y con -ga de la transcripción.
const {tabla,assert}=require('./base.cjs'),{ed}=require('./tercera003.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs')
const F=['oho','noho','huki','vere','tupu','koti','hipu','viri','iri','tui','tuu','hua']
const R=[],C=[],J=[]
for(const c of ed)for(const {id,g,y} of datos(c)){
 for(const [j,w] of y.map(glosa).entries()){
  const b=w.split(' ')
  for(const [i,x] of b.entries()){
   const base=F.find(v=>x===v||x===v+'ga')
   if(!base)continue
   const larga=+(x!==base),prev=b[i-1]||'-',nom=+['te','to','tona','toona','toku'].includes(prev)
   for(const r of [0,1,2]){
    const a=g.filter(t=>Math.abs(t.W-j-1)<=r)
    const seis=+a.some(t=>t.xs.includes(6)),f=+a.some(t=>t.raw.split(/[.:]/).some(u=>/^\d+f$/.test(u))),f74=+a.some(t=>t.raw.split(/[.:]/).some(u=>/^0*74f$/.test(u)))
    R.push({c,id,W:j+1,pos:i+1,base,larga,prev,nom,marco:+(nom&&['ki','i'].includes(b[i-2])),r,seis,f,f74,mixto:+(b.includes(base)&&b.includes(base+'ga')),v:w,z:a.map(t=>t.raw).join(' ')||'-'})
   }
  }
 }
}
for(const c of ed)for(const r of [0,1,2])for(const larga of [0,1])for(const base of [...F,'conjunto','otros','documentados']){
 const a=R.filter(t=>t.c===c&&t.r===r&&t.larga===larga&&(base===t.base||base==='conjunto'&&t.base!=='hua'||base==='otros'&&!['hua','vere'].includes(t.base)||base==='documentados'&&['oho','noho'].includes(t.base)))
 C.push({c,r,larga,base,n:a.length,lineas:new Set(a.map(t=>t.id)).size,...Object.fromEntries(['nom','marco','seis','f','f74','mixto'].map(k=>[k,a.filter(t=>t[k]).length]))})
}
for(const c of ed)for(const base of F)for(const r of [0,1,2]){
 const a=R.filter(t=>t.c===c&&t.base===base&&t.r===r)
 for(const zona of ['pieza','linea'])for(const marca of ['seis','f']){
  let n0=0,n1=0,y0=0,y1=0,n=0
  const clave=t=>zona==='pieza'?t.id[0]:t.id
  const uq=new Set(a.map(clave))
  for(const z of uq){
   const b=a.filter(t=>clave(t)===z&&!t.mixto),u=b.filter(t=>!t.larga),v=b.filter(t=>t.larga)
   if(!u.length||!v.length)continue
   n++;n0+=u.length;n1+=v.length;y0+=u.filter(t=>t[marca]).length;y1+=v.filter(t=>t[marca]).length
  }
  J.push({c,base,r,zona,marca,n,n0,y0,n1,y1})
 }
}
assert.equal(C.find(t=>t.c==='T'&&t.base==='hua'&&t.larga===1&&t.r===0).n,15)
tabla('otrasNga',R.filter(t=>t.larga&&t.r===1));tabla('finalNga',C);tabla('contrasteNga',J)

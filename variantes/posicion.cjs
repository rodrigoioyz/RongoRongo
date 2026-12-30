'use strict'
const fs=require('node:fs'),path=require('node:path')
const {lineas,agrupar,unicos,fam}=require('./literal.cjs')
const {auc,prom,red}=require('../segmentacion/modelo.cjs')
const pred=fs.readFileSync(__dirname+'/entorno.tsv','utf8').trim().split(/\r?\n/).slice(1).map(s=>{
 const [f,ref,forma,familia,tam,l,r,sco,y]=s.split('\t')
 return {f,ref,forma,familia,tam:+tam,l:+l,r:+r,s:+sco,y:+y}
})
function colapsar(forma){
 const a=pred.filter(t=>t.f===forma)
 const b=[...agrupar(a,t=>[t.familia,t.l,t.r].join('/'))].map(([,g])=>{
  const t=g[0]
  return {familia:t.familia,l:t.l,r:t.r,s:t.s,refs:g.map(v=>v.ref),y:unicos(g.map(v=>v.y)).length===1?t.y:null}
 })
 const c=b.filter(t=>t.y!==null)
 const por=[...agrupar(c,t=>t.familia)].map(([familia,d])=>({familia,n:d.length,p:d.filter(t=>t.y).length,v:red(auc(d))}))
 return {n:a.length,p:a.filter(t=>t.y).length,contextos:b.length,mixtos:b.filter(t=>t.y===null),distintos:c.length,
  positivos:c.filter(t=>t.y).length,por,media:red(prom(por.map(t=>t.v).filter(v=>v!==null))),usos:c.filter(t=>t.y)}
}
const lista=[],todas=[]
for(const {seq} of lineas)for(const [i,v] of seq.entries())if(v?.base==='001'){
 const u=seq[i-1],w=seq[i+1]
 const t={ref:v.ref,forma:v.forma,izq:u?.forma,gSeparado:u?u.g!==v.g:null,der:w?.forma,
  previo2:seq[i-2]?.forma,familia:fam(v.o)}
 if(v.forma==='001t')todas.push(t)
 if(u&&[243,460,470,490].includes(u.num))lista.push(t)
}
const dibujo=[]
for(const o of 'ABCDE'){
 const xml=fs.readFileSync(path.join(process.argv[3],o+'.xml'),'utf8')
 for(const [,s] of xml.matchAll(/<line id="[^"]+">([\s\S]*?)<\/line>/g)){
  let prev=null
  for(const [,id,d] of s.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
   const code=d.match(/<code>(.*?)<\/code>/)[1]
   const t={id,code}
   for(const [,k,z] of d.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
    const x=+z.match(/<x>(.*?)<\/x>/)[1],w=+z.match(/<width>(.*?)<\/width>/)[1]
    t[k]=[x,x+w]
   }
   if(prev&&prev.b&&prev.f&&t.b&&t.f&&['001','1','001t','1t'].includes(t.code)&&/^\d{1,3}[a-zA-Z]*$/.test(prev.code)&&!/^0+$/.test(prev.code)){
    const cruza=k=>Math.min(prev[k][1],t[k][1])-Math.max(prev[k][0],t[k][0])
    dibujo.push({id,code,anterior:prev.code,b:red(cruza('b')),f:red(cruza('f'))})
   }
   prev=t
  }
 }
}
const resumen=a=>({n:a.length,b:a.filter(t=>t.b>0).length,f:a.filter(t=>t.f>0).length,ambas:a.filter(t=>t.b>0&&t.f>0).length})
const con=dibujo.filter(t=>t.code.endsWith('t')),sin=dibujo.filter(t=>!t.code.endsWith('t'))
console.log(JSON.stringify({colapsar:['001t','306s','022f'].map(colapsar),lista,todas,solapamiento:{con:resumen(con),sin:resumen(sin),ejemplos:con}},null,2))

'use strict'
// B983. Asociaciones condicionadas a la presencia de 074 y a compartir soporte.
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs')
const [h,...v]=fs.readFileSync(__dirname+'/proyeccion074.tsv','utf8').trim().split(/\r?\n/).map(s=>s.split('\t'))
const D=v.map(l=>Object.fromEntries(l.map((x,i)=>[h[i],x]))).filter(t=>!['37','79'].includes(t.clase))
const A=[],B=[],C=[],f=t=>+t.toFixed(5)
const pares={
 manoConF:t=>t.clase==='manoF'?1:t.clase==='fOtros'&&!/(^|[.:])0*6(?=[.:]|$)/.test(t.raw)?0:null,
 fEnCompuesto:t=>t.clase==='fOtros'&&!/(^|[.:])0*6(?=[.:]|$)/.test(t.raw)?1:t.clase==='lisoOtros'&&!/(^|[.:])0*6(?=[.:]|$)/.test(t.raw)?0:null,
 aislado:t=>+(t.clase==='aislado'),
 parRRC:t=>t.clase==='mano'?1:t.clase==='lisoOtros'&&!/(^|[.:])0*6(?=[.:]|$)/.test(t.raw)?0:null
}
for(const [par,cond] of Object.entries(pares))for(const c of par==='aislado'?['T','RRC']:[par==='parRRC'?'RRC':'T']){
 for(const zona of ['todos','sinPar'])for(const control of ['ninguno','pieza','linea']){
  const L=D.filter(t=>t.c===c&&cond(t)!==null&&(zona==='todos'||!['Br9','Bv3'].includes(t.id)))
  const grupos=new Map()
  for(const t of L){
   const clave=control==='ninguno'?'*':control==='pieza'?t.id[0]:t.id
   if(!grupos.has(clave))grupos.set(clave,[[],[]])
   grupos.get(clave)[cond(t)].push(t)
  }
  for(const voz of ['hua','huaga','kiTe','familia','calabaza']){
   const S={c,par,zona,control,voz},z={estratos:0,n1:0,n0:0,con1:0,con0:0,esperado:0,mas:0,menos:0}
   for(const [clave,[a,b]] of grupos){
    if(!a.length||!b.length)continue
    const i=a.filter(t=>+t[voz]).length,j=b.filter(t=>+t[voz]).length
    const esp=b.length*(i+j)/(a.length+b.length)
    z.estratos++;z.n1+=b.length;z.n0+=a.length;z.con1+=j;z.con0+=i;z.esperado+=esp
    z.mas+=+(j*a.length>i*b.length);z.menos+=+(j*a.length<i*b.length)
    if(zona==='todos'&&control!=='ninguno')B.push({...S,clave,n1:b.length,n0:a.length,con1:j,con0:i,esperado:f(esp),refs1:b.map(t=>t.ref).join(' '),refs0:a.map(t=>t.ref).join(' ')})
   }
   A.push({...S,...z,esperado:f(z.esperado)})
  }
 }
}
const {datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs')
for(const c of ['T','D1','D2','RRC'])for(const {id,g,y}of datos(c))for(const [i,t]of g.entries())if(c==='RRC'?t.raw==='600.600.10':/^0*415$/.test(t.raw)){
 const v=g[i+1],p=y.flatMap((s,k)=>/\berua\b.*\bmanu\b/.test(glosa(s))?[k+1]:[])
 C.push({c,id,ref:t.ref,grupo:t.raw,sig:v?.raw||'-',otro:g[i+2]?.raw||'-',W:p.join(' ')||'-',voz:p.map(k=>y.slice(k-1,k+3).map(glosa).join(' / ')).join(' | ')||'-'})
}
assert(A.some(t=>t.n1>0))
tabla('base074',A);tabla('base074detalle',B);tabla('aves074',C)

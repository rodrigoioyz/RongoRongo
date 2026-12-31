'use strict'
// B880. Primero extraer todas las parejas orales en el mismo W o dos W contiguos.
const {tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const a=[],b=[],control=[],radios=[1,2,3,4]
const tipos=['4.600','600.4','4.660','660.4','4.400','400.4']
for(const c of ed){
 const A=[]
 for(const {id,y,g} of datos(c)){
  const v=y.map(glosa),pares=[]
  for(let j=0;j<v.length;j++)for(let k=j;k<=Math.min(j+1,v.length-1);k++){
   const p=v[j].trim().split(/\s+/),q=v[k].trim().split(/\s+/)
   for(const nombre of ['ihe','hokohuki'])for(const dir of ['antes','despues']){
    const [x,z]=dir==='antes'?[nombre,'manu']:['manu',nombre]
    if(!p.includes(x)||!q.includes(z)||(j===k&&p.indexOf(x)>=q.lastIndexOf(z)))continue
    pares.push({id,ini:j+1,fin:k+1,nombre,dir,voz:v.slice(j,k+1).join(' / ')})
   }
  }
  const D=(p,t)=>Math.max(Math.abs(p.ini-t.W),Math.abs(p.fin-t.W))
  const forma=t=>t.xs.join('.'),dir=t=>t.xs[0]===4?'antes':'despues'
  const dobles=g.filter(t=>tipos.includes(forma(t)))
  for(const t of dobles){
   const r={c,id,ref:t.ref,G:t.g,dibujo:t.raw,forma:forma(t),centro:t.W,dir:dir(t)}
   for(const d of radios){
    const s=pares.filter(p=>D(p,t)<=d&&p.dir===r.dir)
    r['W'+d]=s.map(p=>p.ini+'-'+p.fin+' '+p.nombre).join('|')||'-'
    if(d===2){
     r.texto=s.map(p=>p.voz).join(' | ')||'-'
     r.inverso=pares.filter(p=>D(p,t)<=d&&p.dir!==r.dir).map(p=>p.ini+'-'+p.fin+' '+p.nombre).join('|')||'-'
    }
   }
   a.push(r)
  }
  if(c==='RRC')for(const p of pares)b.push({...p,candidatos:dobles.filter(t=>D(p,t)<=2&&dir(t)===p.dir).map(t=>t.ref).join('|')||'-'})
  for(const t of g.filter(t=>forma(t)==='4.600'||(t.xs.includes(600)&&!t.xs.includes(4)))){
   const manu=v.some((w,i)=>Math.abs(i+1-t.W)<=2&&/\bmanu\b/.test(w))
   const ok=pares.filter(p=>D(p,t)<=2&&p.dir==='antes')
   A.push({obj:id[0],tipo:forma(t)==='4.600'?'4.600':'600_sin_4',manu,ihe:ok.some(p=>p.nombre==='ihe'),hoko:ok.some(p=>p.nombre==='hokohuki')})
  }
 }
 for(const obj of ['A','C','B','E','total'])for(const tipo of ['4.600','600_sin_4']){
  const L=A.filter(t=>(obj==='total'||t.obj===obj)&&t.tipo===tipo)
  control.push({c,obj,tipo,n:L.length,manu:L.filter(t=>t.manu).length,ihe_manu:L.filter(t=>t.ihe).length,hoko_manu:L.filter(t=>t.hoko).length})
 }
}
const f=a.filter(t=>t.c==='RRC'&&t.forma==='4.600')
assert(f.length===7&&f.every(t=>t.W2!=='-'))
// En este subconjunto se puede escoger una pareja distinta por grupo, respetando el orden.
const usados=new Set()
for(const t of f){
 const p=b.find(u=>u.candidatos.split('|').includes(t.ref)&&!usados.has(u)&&u.ini>Math.max(0,...[...usados].filter(q=>q.id===t.id).map(q=>q.fin)))
 assert(p,'falta pareja para '+t.ref)
 usados.add(p)
}
tabla('avesIhe',a)
tabla('vocesAves',b)
tabla('controlAves',control)

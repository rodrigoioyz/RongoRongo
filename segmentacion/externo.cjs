'use strict'
// B625. Se usan exclusivamente las etiquetas de barra de I para entrenar.
const assert=require('node:assert/strict')
const {grupos}=require('./muestra.cjs')
const {sum,prom,red,auc}=require('./modelo.cjs')
const {D1,D2}=require('./matrices.cjs')
const base=grupos.flat()
const r=sum(base.map(t=>t.y))/base.length
const pares=new Set(base.map(t=>t.l+'/'+t.r))
function aprender(k){
 const mapa=new Map()
 for(const t of base){
  const a=mapa.get(t[k])||{b:0,n:0}
  a.b+=t.y;a.n++;mapa.set(t[k],a)
 }
 return v=>{
  const {b,n}=mapa.get(v)||{b:0,n:0}
  const p=(b+8*r)/(n+8)
  return Math.log(p/(1-p))-Math.log(r/(1-r))
 }
}
const L=aprender('l'),R=aprender('r')
const legible=g=>g.length>0&&g.every(v=>Number.isInteger(v)&&v>0&&v!==128&&v!==999)
const quitar=g=>g.filter(x=>x!==76)
const escrito=n=>n.toFixed(0).padStart(3,'0')
const rotulo=g=>g.map(escrito).join('.')
const duda=(id,i)=>id==='Gb2'&&i===29||id==='Gb3'&&[18,19].includes(i)||
 id==='Tb8'&&i>=8&&i<=17||id==='Tb4'&&i===9||id==='Tb3'&&i===9
const fam=k=>'HPQ'.includes(k)?'HPQ':'GK'.includes(k)?'GK':k
function extraer(m){
 const motivos={duda:0,vacio:0,noFinalOMultiple:0}
 const lineas=m.filter(([id])=>id[0]!=='I').map(([id,gs])=>{
  const datos=[]
  for(let i=1;i<gs.length;i++){
   const a=gs[i-1],b=gs[i]
   if(!legible(a)||!legible(b)){motivos.duda++;continue}
   const c=quitar(a),d=quitar(b)
   if(!c.length||!d.length){motivos.vacio++;continue}
   const y=b.length-d.length
   if(y>1||y&&b.at(-1)!==76){motivos.noFinalOMultiple++;continue}
   const l=c.at(-1),r=d[0],x=L(l),z=R(r)
   datos.push({id,g:i+1,a:rotulo(a),b:rotulo(b),l,r,s:Math.round((x+z)*1e10)/1e10,
    izq:red(x),der:red(z),y,nuevo:+!pares.has(l+'/'+r),simple:+(d.length===1),dudoso:+(duda(id,i)||duda(id,i+1))})
  }
  return {id,obj:id[0],familia:fam(id[0]),datos,espacios:Math.max(0,gs.length-1)}
 })
 assert.equal(sum(lineas.map(f=>f.espacios)),sum(lineas.map(f=>f.datos.length))+sum(Object.values(motivos)))
 return {lineas,motivos}
}
const filtrar=(a,p)=>a.map(f=>({...f,datos:f.datos.filter(p)}))
function calcular(a,k='s',detalle=false){
 const filas=a.map(({id,obj,familia,datos})=>({id,obj,familia,n:datos.length,b:sum(datos.map(t=>t.y)),v:auc(datos,k)}))
 const objetos=[...new Set(a.map(t=>t.obj))].map(obj=>{
  const todas=filas.filter(t=>t.obj===obj),f=todas.filter(t=>t.v!==null)
  return {obj,familia:fam(obj),n:sum(todas.map(t=>t.n)),b:sum(todas.map(t=>t.b)),lineas:f.length,
   sitiosComparables:sum(f.map(t=>t.n)),v:prom(f.map(t=>t.v))}
 })
 const familias=[...new Set(a.map(t=>t.familia))].map(familia=>({familia,v:prom(objetos.filter(t=>t.familia===familia&&t.v!==null).map(t=>t.v))}))
 const activas=familias.filter(t=>t.v!==null)
 const r={n:sum(filas.map(t=>t.n)),b:sum(filas.map(t=>t.b)),lineas:filas.filter(t=>t.v!==null).length,
  sitiosComparables:sum(objetos.map(t=>t.sitiosComparables)),objetos:objetos.filter(t=>t.v!==null).length,
  familias:activas.length,auc:red(prom(activas.map(t=>t.v)))}
 const rnd=t=>({...t,v:red(t.v)})
 if(detalle)Object.assign(r,{porObjeto:objetos.map(rnd),porFamilia:familias.map(rnd),porLinea:filas.map(rnd)})
 return r
}
function control(a,v){
 // Cada línea tiene un número finito de rotaciones. Tabularlas una vez.
 const activas=a.filter(f=>auc(f.datos)!==null)
 const sim=activas.map(({datos:f,obj,familia})=>{
  const n=f.length,k=activas.filter(t=>t.obj===obj).length
  const p=new Set(activas.filter(t=>t.familia===familia).map(t=>t.obj)).size
  const h=new Set(activas.map(t=>t.familia)).size
  return f.map((_,d)=>auc(f.map((t,j)=>({s:t.s,y:f[(j+d)%n].y})))/(k*p*h))
 })
 const real=sum(sim.map(t=>t[0]))
 assert.equal(red(real),v)
 let seed=625
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
 const muestras=Array.from({length:4999},()=>sum(sim.map(t=>t[Math.floor(rng()*t.length)]))).sort((x,y)=>x-y)
 const ge=muestras.filter(x=>x>=real-1e-12).length
 return {semilla:625,n:4999,ge,cola:(1+ge)/5000,media:red(prom(muestras)),q025:red(muestras[124]),q975:red(muestras[4874])}
}
const {lineas:a,motivos}=extraer(D2),{lineas:b,motivos:m1}=extraer(D1)
const principal=calcular(a,'s',true)
const local=s=>a.filter(f=>f.id.startsWith(s))
const foco=s=>({todo:calcular(local(s)),restringido:calcular(filtrar(local(s),t=>!t.dudoso))})
if(process.argv.includes('--sitios')){
 const campos=Object.keys(a.flatMap(t=>t.datos)[0])
 console.log([['matriz',...campos].join('\t'),...[a,b].flatMap((m,i)=>m.flatMap(f=>f.datos.map(t=>['D'+(2-i),...campos.map(k=>t[k])].join('\t'))))].join('\n'))
}else console.log(JSON.stringify({principal,motivos,referencia:control(a,principal.auc),izq:calcular(a,'izq'),der:calcular(a,'der'),
 sinGKT:calcular(a.filter(t=>!['GK','T'].includes(t.familia))),nuevos:calcular(filtrar(a,t=>t.nuevo)),simples:calcular(filtrar(a,t=>t.simple)),
 Gb:foco('Gb'),Tb:foco('Tb'),GvD1:calcular(b.filter(f=>f.id.startsWith('Gv'))),
 D1:calcular(b,'s',true),excluidosD1:m1},null,2))

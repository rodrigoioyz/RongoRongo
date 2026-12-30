'use strict'
const fs=require('node:fs'),path=require('node:path')
const {assert,bases,agrupar,tsv,tabla}=require('./base.cjs')
const {contorno,cargar}=require('../variantes/trazos.cjs')
const {media,macro,red}=require('./transferencia.cjs')
const previo=require('../variantes/rasgos.json').general.por
const claves=new Set(previo.map(t=>t.base+'/'+t.o))
const raiz=process.argv[3]
const {todos}=cargar(raiz)
const casos=todos.filter(t=>(claves.has(t.base+'/'+t.o)||t.base==='073')&&['','f'].includes(t.suf))
const ids=new Set(casos.map(t=>t.ref))
function perfiles(d){
 const s=contorno(d),p=[]
 for(let e=0;e<2;e++){
  const v=s.flatMap(z=>[z[e],z[e+2]])
  p.push([Math.min(...v),Math.max(...v)])
 }
 const escala=Math.max(...p.map(([a,b])=>b-a)),out=[]
 // Eje horizontal -> arriba, abajo. Eje vertical -> izquierda, derecha.
 for(let e=0;e<2;e++){
  const [a,b]=p[e]
  const low=Array(201).fill(-Infinity),high=low.slice()
  for(const z of s){
   const x=z[e],y=z[1-e],u=z[e+2],v=z[3-e]
   if(x===u)continue
   const l=Math.max(0,Math.ceil((Math.min(x,u)-a)*200/(b-a)-1e-7))
   const r=Math.min(200,Math.floor((Math.max(x,u)-a)*200/(b-a)+1e-7))
   for(let i=l;i<=r;i++){
    const h=(y+(v-y)*((a+i*(b-a)/200-x)/(u-x)))/escala
    low[i]=Math.max(low[i],-h);high[i]=Math.max(high[i],h)
   }
  }
  out.push(low,high)
 }
 return out
}
function picos(v){
 const candidatos=[]
 for(let i=1;i<200;i++){
  const z=v[i]
  if(!Number.isFinite(z)||z<=v[i-1]||z<v[i+1])continue
  const descenso=k=>{
   let y=z
   for(let j=1;j<=18;j++){
    const t=v[i+j*k]
    if(!Number.isFinite(t))break
    y=Math.min(y,t)
   }
   return z-y
  }
  const h=Math.min(descenso(1),descenso(-1))
  if(h>=.025)candidatos.push({i,h})
 }
 const validos=[]
 for(const a of candidatos.sort((a,b)=>b.h-a.h||a.i-b.i))
  if(validos.every(b=>Math.abs(a.i-b.i)>11))validos.push(a)
 return validos.map(t=>t.h)
}
const datos=new Map()
for(const o of 'ABCDE'){
 const xml=fs.readFileSync(path.join(raiz,o+'.xml'),'utf8')
 for(const [,ref,g] of xml.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
  if(!ids.has(ref))continue
  const v={}
  for(const [,k,d] of g.matchAll(/<image [^>]*type="([bf])">\s*<path [^>]* d="([^"]+)"/g))v[k]=perfiles(d).map(picos)
  datos.set(ref,v)
 }
}
assert.equal(datos.size,821)
const lados=['arriba','abajo','izq','der']
function medir(h){
 const todas=casos.map(({base,o,ref,suf})=>{
  const p=datos.get(ref),c=k=>p[k].map(a=>a.filter(y=>y>=h).length)
  const b=c('b'),f=c('f'),comun=lados.filter((_,i)=>b[i]>=2&&f[i]>=2)
  return {ref,base,o,y:+!!suf,B:b.join(','),F:f.join(','),b:Math.max(...b),f:Math.max(...f),comun:comun.join('+'),detectado:+!!comun.length}
 })
 const filas=todas.filter(t=>claves.has(t.base+'/'+t.o))
 assert.equal(filas.length,811)
 const todos73=todas.filter(t=>t.base==='073')
 function contraste(g){
  const p=g.filter(t=>t.y),q=g.filter(t=>!t.y)
  const tasa=k=>media(p.map(t=>media(q.map(v=>(1+Math.sign(t[k]-v[k]))/2))))
  return {nf:p.length,n0:q.length,aciertos:p.filter(t=>t.detectado).length,falsos:q.filter(t=>t.detectado).length,b:red(tasa('b')),f:red(tasa('f'))}
 }
 const por=[...agrupar(filas,t=>t.base)].map(([base,g])=>{
  const piezas=[...agrupar(g,t=>t.o)].map(([o,a])=>({o,...contraste(a)}))
  return {base,b:red(media(piezas.map(t=>t.b))),f:red(media(piezas.map(t=>t.f))),piezas}
 })
 const {b,f,...conf}=contraste(filas)
 const s=filas.filter(t=>t.base==='073')
 const resumen={h,...conf,b:red(media(por.map(t=>t.b))),f:red(media(por.map(t=>t.f))),
  mayor_en_ambas:por.filter(t=>t.b>.5&&t.f>.5).length,con73:contraste(s),amplio73:contraste(todos73),por73:por.find(t=>t.base==='073')}
 return {resumen,por,filas,todos73}
}
const {resumen,por,filas,todos73}=medir(.035)
const ancho=require('./cajas.json'),union=require('./contacto.json')[0]
function rho(a,b){
 const rango=x=>x.map(v=>x.filter(u=>u<v).length+x.filter(u=>u===v).length/2-x.length/2)
 const x=rango(a),y=rango(b)
 return red(x.reduce((s,v,i)=>s+v*y[i],0)/Math.hypot(...x)/Math.hypot(...y))
}
function correlacion(mismos){
 const xy=[]
 for(const base of bases){
  const a=ancho.filas.filter(t=>t.base===base),u=union.filas.filter(t=>t.base===base)
  const p=mismos?a.filter(t=>u.some(v=>t.o===v.o)):a
  const v=mismos?u.filter(t=>p.some(v=>t.o===v.o)):u
  if(!p.length||!v.length)continue
  const k=f=>red(macro(p.map(t=>({...t,valor:t[f]}))).valor)
  xy.push({base,b:k('b'),f:k('f'),dif:red(macro(v).valor)})
 }
 const r=k=>rho(xy.map(t=>t[k]),xy.map(t=>t.dif))
 return {n:xy.length,b:r('b'),f:r('f'),xy}
}
const salida={resumen,umbrales:[.025,.05].map(h=>medir(h).resumen),por,
 todos:correlacion(false),mismas:correlacion(true),casos73:todos73}
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(filas[0]),filas))
else console.log(JSON.stringify(salida,null,1))

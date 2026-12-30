'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const sha={
 A:'d5f4ee1bf419b7e79ed936d7d88e9dc80782763c9bfc44c560585e1f80ca62b0',
 B:'659920e906a675e0f5b421c4d86cfcd0a06ec6c0c956dd0cd4c0eaade081ef25',
 C:'2fbab710bd1dabbed90c93a9a57249fa1358a685fb6d9bea72cbe7f2b2a969d2',
 D:'4c58a5c086ae20ddb2baccd0a9eb02caaac874dc2f48b823227afc3f2850c60f',
 E:'fbb6fb9e196396043741e61734f5ccafaafa3b967532467431785d6725d97940',
 F:'7b53c371c18f8a80b9c61bff7e0a9b143702c00825ee24b6e1a3b6bb1092b093'}
function contorno(d){
 // Las seis fuentes emplean solo órdenes absolutas M, L, C y cierre de subruta.
 const seg=[]
 let x,y,u,v
 function tramo(a,b){
  if(x!==a||y!==b)seg.push([x,y,a,b])
  x=a;y=b
 }
 const cub=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3
 assert(!/[^MLCzZ.,\s0-9+-]/.test(d))
 for(const [,op,col] of d.matchAll(/([MLCzZ])([^MLCzZ]*)/g)){
  const r=col.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  assert(r.every(Number.isFinite))
  if(op.toLowerCase()==='z'){assert(!r.length);tramo(u,v);continue}
  if(op==='M'){x=u=r.shift();y=v=r.shift()}
  const l=op==='C'?6:2
  assert(r.length%l===0)
  for(let i=0;i<r.length;i+=l){
   if(l===2)tramo(r[i],r[i+1])
   else{
    const a=x,b=y
    for(let j=1;j<=12;j++){
     const t=j/12
     tramo(cub(a,r[i],r[i+2],r[i+4],t),cub(b,r[i+1],r[i+3],r[i+5],t))
    }
   }
  }
 }
 return seg
}
function descriptor(d){
 const s=contorno(d)
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
 for(const [x,y,u,v] of s){
  x0=Math.min(x0,x,u);y0=Math.min(y0,y,v)
  x1=Math.max(x1,x,u);y1=Math.max(y1,y,v)
 }
 const factor=14/Math.max(x1-x0,y1-y0),dx=7.5-factor*(x0+x1)/2,dy=7.5-factor*(y0+y1)/2
 const bins=new Float64Array(256)
 for(const [x,y,u,v] of s){
  const h=Math.hypot(u-x,v-y)*factor,n=Math.max(1,Math.ceil(4*h)),w=h/n
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,a=(x+(u-x)*t)*factor+dx,b=(y+(v-y)*t)*factor+dy
   const i=Math.floor(a),k=Math.floor(b),p=i+16*k,l=a-i,r=b-k
   bins[p]+=w*(1-l)*(1-r);bins[p+1]+=w*l*(1-r)
   bins[p+16]+=w*(1-l)*r;bins[p+17]+=w*l*r
  }
 }
 const norma=Math.hypot(...bins)
 assert(norma>0)
 return bins.map(x=>x/norma)
}
function cargar(base){
 const todos=[],sitios=[],cobertura=[],rutas=new Set()
 let duplicadas=0
 for(const o of 'ABCDEF'){
  const xml=fs.readFileSync(path.join(base,o+'.xml'),'utf8').replace(/\r\n/g,'\n')
  assert.equal(crypto.createHash('sha256').update(xml).digest('hex'),sha[o],o)
  const lista=[]
  for(const [,id,s] of xml.matchAll(/<line id="([^"]+)">([\s\S]*?)<\/line>/g)){
   const glyphs=[...s.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)]
   let anterior='-'
   for(const [,ref,g] of glyphs){
    const code=g.match(/<code>(.*?)<\/code>/)[1],link=g.match(/<link>(.*?)<\/link>/)[1]
    const m=code.match(/^(\d{1,3})([A-Za-z]*)$/),ok=!!m&&+m[1]>0&&+m[1]!==999
    const vec={}
    for(const [,k,z] of g.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
     assert(!vec[k]);const d=z.match(/<path [^>]* d="([^"]+)"/)[1]
     if(rutas.has(d))duplicadas++
     rutas.add(d);vec[k]=d
    }
    const n=Object.keys(vec).length,simple=anterior==='-'&&['-','*'].includes(link)
    const t={o,id,ref,code,anterior,link,simple:+simple,n,ok:+ok}
    lista.push(t);sitios.push(t);anterior=link
    if(n!==2||!ok)continue
    const base=m[1].padStart(3,'0'),suf=m[2]
    todos.push({...t,base,suf,forma:base+suf,b:descriptor(vec.b),f:descriptor(vec.f)})
   }
  }
  assert.equal(lista.length,(xml.match(/<glyph /g)||[]).length)
  const num=p=>lista.filter(p).length
  cobertura.push({o,total:lista.length,dos:num(t=>t.n===2),una:num(t=>t.n===1),ninguna:num(t=>!t.n),
   aptas:num(t=>t.n===2&&t.ok),simples:num(t=>t.n===2&&t.ok&&t.simple)})
 }
 return {todos,sitios,cobertura,duplicadas}
}
const cos=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s}
const agrupar=(a,f)=>{const m=new Map();for(const t of a){const k=f(t);if(!m.has(k))m.set(k,[]);m.get(k).push(t)}return m}
const media=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null
const red=x=>x===null?null:+x.toFixed(8)
function pareja(a){
 const filas=[]
 for(const [,g] of agrupar(a,t=>t.o+'/'+t.forma)){
  if(g.length<2)continue
  let s=0
  for(const x of g){
   const v=cos(x.b,x.f)
   for(const y of g)if(x!==y)s+=Math.sign(v-cos(x.b,y.f))*.5+.5
  }
  filas.push({o:g[0].o,forma:g[0].forma,n:g.length,v:s/g.length/(g.length-1)})
 }
 const resumen=z=>({clases:z.length,n:z.reduce((u,t)=>u+t.n,0),auc:red(media(z.map(t=>t.v)))})
 return {global:resumen(filas),por:Object.fromEntries([...agrupar(filas,t=>t.o)].map(([k,v])=>[k,resumen(v)]))}
}
if(require.main===module){
 const {todos,cobertura,duplicadas}=cargar(process.argv[2])
 console.log(JSON.stringify({cobertura,duplicadas,n:todos.length,formas:new Set(todos.map(t=>t.forma)).size,
  pareja:pareja(todos),simple:pareja(todos.filter(t=>t.simple))},null,2))
}
module.exports={cargar,descriptor,contorno,cos,agrupar,media,red}

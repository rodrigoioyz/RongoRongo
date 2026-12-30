'use strict'
const {assert,tsv,tabla}=require('./alinear.cjs')
const fs=require('node:fs'),path=require('node:path')
const {perfiles,picos}=require('../familiaF/perfiles.cjs')
const {cargar}=require('../variantes/trazos.cjs')
const raiz=process.argv[3]
const {sitios}=cargar(raiz)
const d=new Map(),formas=[]
const med=a=>{const v=a.slice().sort((a,b)=>a-b);return (v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2}
const red=x=>+x.toFixed(4)
for(const o of 'ABCDEF'){
 const xml=fs.readFileSync(path.join(raiz,o+'.xml'),'utf8')
 for(const [,id,g] of xml.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
  const img={}
  for(const [,k,z] of g.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
   const [x,y,w,h]=Array.from(z.matchAll(/<(?:x|y|width|height)>(.*?)<\//g),m=>+m[1])
   assert(w>0&&h>0)
   img[k]={x,y,w,h,path:z.match(/<path [^>]* d="([^"]+)"/)[1]}
  }
  d.set(id,img)
 }
}
const pares=[],relieve=[],dudas=[]
for(const [i,t] of sitios.entries()){
 if(!/^073/.test(t.code))continue
 const u=sitios[i+1],mano=t.link==='.'&&u?.id===t.id&&['006','064','064a'].includes(u.code)
 if(t.code==='073'&&mano&&t.n===2&&u.n===2){
  for(const k of ['b','f']){
   const z=d.get(t.ref)[k],v=d.get(u.ref)[k]
   const dx=(v.x+v.w/2-z.x-z.w/2)/z.h
   const dy=(v.y+v.h/2-z.y-z.h/2)/z.h
   const borde=(v.x-z.x-z.w)/z.h
   const ancho=(Math.max(z.x+z.w,v.x+v.w)-Math.min(z.x,v.x))/z.h
   pares.push({ref:t.ref,mano:u.ref,numero:u.code,serie:k,dx:red(dx),dy:red(dy),separacion:red(borde),
    alto:red(v.h/z.h),ancho_conjunto:red(ancho),cuerpo:red(z.w/z.h)})
  }
 }
 if(t.code==='073f'||/[?!]/.test(t.code)){
  const datos={ref:t.ref,codigo:t.code}
  for(const k of ['b','f']){
   const z=d.get(t.ref)[k]
   if(!z)continue
   const p=perfiles(z.path).map(p=>picos(p).filter(h=>h>=.035).length)
   datos[k]={izq:p[2],der:p[3],ancho:red(z.w/z.h)}
  }
  if(t.code==='073f')relieve.push(datos)
  else dudas.push(datos)
 }
}
function juntar(k,n){
 const a=pares.filter(t=>t.serie===k&&t.numero===n)
 if(!a.length)return null
 return {n:a.length,derecha:a.filter(t=>t.dx>0).length,centros_fuera:a.filter(t=>t.dx>t.cuerpo/2).length,
  mediana_alto:med(a.map(t=>t.alto)),mediana_distancia:med(a.map(t=>t.dx)),
  mediana_ancho:med(a.map(t=>t.ancho_conjunto)),mediana_cuerpo:med(a.map(t=>t.cuerpo))}
}
const resumen=['b','f'].map(k=>({serie:k,extendida:juntar(k,'006'),bifurcada:juntar(k,'064'),
 mediana_f:med(relieve.filter(t=>t[k]).map(t=>t[k].ancho)),
 bilaterales:relieve.filter(t=>t[k]?.izq>=2&&t[k]?.der>=2).length}))
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(pares[0]),pares))
else console.log(JSON.stringify({resumen,relieve,dudas,pares},null,1))

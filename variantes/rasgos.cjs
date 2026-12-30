'use strict'
const {contorno,cargar,agrupar,media,red}=require('./trazos.cjs')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const dir=process.argv[2]
const {todos}=cargar(dir)
const elegidos=todos.filter(t=>t.suf===''||t.suf==='f'||t.forma==='001t')
const formas=new Set(elegidos.filter(t=>t.suf).map(t=>t.base))
const mapa=new Map(elegidos.filter(t=>formas.has(t.base)).map(t=>[t.ref,{ref:t.ref,o:t.o,id:t.id,base:t.base,forma:t.forma,simple:t.simple}]))
function casco(a){
 const puntos=a.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1])
 const giro=([x,y],[u,v],[r,s])=>(u-x)*(s-y)-(v-y)*(r-x)
 function cadena(p){
  const r=[]
  for(const q of p){
   while(r.length>1&&giro(r.at(-2),r.at(-1),q)<=0)r.pop()
   r.push(q)
  }
  return r.slice(0,-1)
 }
 return cadena(puntos).concat(cadena(puntos.reverse()))
}
function medidas(d){
 const s=[...d.matchAll(/M[^M]*?[zZ]/g)].map(m=>{
  const t=contorno(m[0])
  const area=Math.abs(t.reduce((v,[x,y,a,b])=>v+x*b-y*a,0))/2
  return {t,area}
 }).sort((x,y)=>y.area-x.area)
 assert(s.length&&s[0].area>0)
 const mayor=s[0].t
 const per=mayor.reduce((z,[x,y,a,b])=>z+Math.hypot(a-x,b-y),0)
 const c=casco(mayor)
 const env=c.reduce((v,[x,y],i)=>v+Math.hypot(c[(i+1)%c.length][0]-x,c[(i+1)%c.length][1]-y),0)
 const yy=s.flatMap(t=>t.t.map(x=>x[1])),mn=Math.min(...yy),mx=Math.max(...yy)
 assert(per/env>=1-1e-9)
 return {razon:per/env,alto:mx-mn,centro:(mn+mx)/2}
}
for(const o of 'ABCDEF'){
 const xml=fs.readFileSync(path.join(dir,o+'.xml'),'utf8')
 for(const [,ref,g] of xml.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
  const q=mapa.get(ref);if(!q)continue
  for(const [,k,z] of g.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
   q[k]=medidas(z.match(/<path [^>]* d="([^"]+)"/)[1])
  }
 }
}
function comparar(a,p,k,d=1){
 const r=a.filter(p),n=a.filter(t=>!p(t))
 if(!r.length||!n.length)return null
 const calc=x=>media(r.flatMap(t=>n.map(u=>(1+d*Math.sign(t[x][k]-u[x][k]))/2)))
 return {base:a[0].base,o:a[0].o,baseN:n.length,sufN:r.length,b:calc('b'),f:calc('f')}
}
const todo=[...mapa.values()]
const round=t=>({...t,b:red(t.b),f:red(t.f)})
const mediaDos=a=>({b:media(a.map(t=>t.b)),f:media(a.map(t=>t.f))})
function conjunto(a,dos){
 const l=[...agrupar(a.filter(t=>t.forma!=='001t'),t=>t.base+t.o).values()].map(g=>comparar(g,t=>t.forma.endsWith('f'),'razon')).filter(t=>t&&(!dos||Math.min(t.baseN,t.sufN)>=2))
 const porBase=[...agrupar(l,t=>t.base)].map(([base,g])=>({base,n:g.length,...mediaDos(g)}))
 const sin=porBase.filter(t=>t.base!=='022')
 return {bases:porBase.length,pares:l.length,todas:round(mediaDos(porBase)),sin022:round(mediaDos(sin)),porBase:porBase.map(round),por:l.map(round)}
}
const ts=[]
for(const [id,g] of agrupar(todo.filter(t=>['001t','001'].includes(t.forma)),t=>t.id)){
 for(const v of g.filter(t=>t.forma==='001t')){
  const a=[v,...g.filter(t=>t.forma==='001')]
  const menor=comparar(a,t=>t===v,'alto',-1),bajo=comparar(a,t=>t===v,'centro')
  ts.push({id,ref:v.ref,menor:menor&&round(menor),bajo:bajo&&round(bajo)})
 }
}
const r={general:conjunto(todo,false),dobles:conjunto(todo,true),aislados:conjunto(todo.filter(t=>t.simple),false),ts,
 par:['Cb12-029','Cb12-030'].map(x=>mapa.get(x))}
if(process.argv.includes('--tabla'))console.log(['ref\tforma\tsimple\trazonB\trazonF\taltoB\taltoF\tcentroB\tcentroF',...todo.map(t=>[t.ref,t.forma,t.simple,...['razon','alto','centro'].flatMap(k=>[red(t.b[k]),red(t.f[k])])].join('\t'))].join('\n'))
else console.log(JSON.stringify(r,null,2))

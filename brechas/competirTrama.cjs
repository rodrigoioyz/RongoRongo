'use strict'
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {palabras}=require('./marcasPunta.cjs'),{ed}=require('./tercera003.cjs')
const {barra}=require('./matrizTrama.cjs'),{optimos}=require('./juntasTrama.cjs')
const red=x=>+x.toPrecision(7)
function menciones(y,f){
 return y.flatMap((w,j)=>{
  const v=palabras(w),loc=v.flatMap((s,i)=>s==='henua'||f&&s==='fenua'?[i]:[])
  if(!loc.length)return []
  const prev=loc.map(i=>v.slice(Math.max(0,i-2),i).join(' '))
  return [{a:j+1,b:j+1,prev,voz:v.join(' ')}]
 })
}
function registro(c,r,f=0){
 const a=[]
 for(const {id,g,y} of datos(c)){
  const G=g.filter(t=>barra(t,c)),W=menciones(y,f)
  if(!G.some(t=>barra(t,c)!=='L'))continue
  const {L}=optimos(G,W,r)
  a.push({id,G,W,L:L.map(l=>l.map(([t,w])=>({id,ref:t.ref,raw:t.raw,centro:t.W,sup:barra(t,c),W:w.a,prev:w.prev.join('/'),voz:w.voz})))})
 }
 return a
}
const filtros={kiTe:s=>s==='ki te',ki:s=>s.split(' ').includes('ki'),te:s=>s.split(' ').at(-1)==='te',iTe:s=>s==='i te',koTe:s=>s==='ko te'}
function comb(n,k){
 if(k<0||k>n)return 0
 let r=1
 for(let i=1;i<=k;i++)r=r*(n-i+1)/i
 return Math.round(r)
}
function exacta(lista,test){
 let dist=[1],m=0,x=0,l=0,z=0,info=0,comparables=0
 for(const a of lista){
  let t=0,k=0,h=0,n=0
  for(const v of a){
   const val=v.prev.split('/').map(test)
   if(!val.every(u=>u===val[0]))continue
   n++;k+=+val[0];t+=+(v.sup!=='L');h+=+(val[0]&&v.sup!=='L')
  }
  if(!t||n===t)continue
  comparables++;info+=+(k>0&&k<n)
  m+=t;x+=h;l+=n-t;z+=k-h
  const b=Array(dist.length+t).fill(0)
  for(let j=0;j<=t;j++){
   const q=comb(k,j)*comb(n-k,t-j)/comb(n,t)
   dist.forEach((p,i)=>b[i+j]+=p*q)
  }
  dist=b
 }
 assert(Math.abs(dist.reduce((s,p)=>s+p,0)-1)<1e-8)
 return {comparables,info,m,x,l,z,esp:red(dist.reduce((s,p,i)=>s+i*p,0)),cola:red(dist.slice(x).reduce((s,p)=>s+p,0))}
}
module.exports={registro,exacta,filtros}
if(require.main===module){
 const detalle=[],tasas=[],soporte=[]
 for(const c of ed)for(const r of [0,1,2,3])for(const f of [0,1]){
  const A=registro(c,r,f)
  let rutas=[[]]
  for(const {id,G,L}of A){
   if(r===2&&!f){
    L.forEach((l,j)=>l.forEach(t=>detalle.push({c,ruta:j+1,n:L.length,...t})))
    for(const t of G.filter(t=>barra(t,c)!=='L')){
     const pos=new Set(L.map(l=>l.find(q=>q.ref===t.ref)?.W??'-'))
     soporte.push({c,id,ref:t.ref,raw:t.raw,sup:barra(t,c),centro:t.W,pos:[...pos].join('|'),estable:+(pos.size===1&&!pos.has('-'))})
    }
   }
   // Colapsar solo rutas idénticas para todos los recuentos condicionados.
   const unicos=new Map()
   for(const l of L){
    const k=l.some(z=>z.sup==='L')&&l.some(z=>z.sup!=='L')?JSON.stringify(l.map(z=>z.sup+':'+z.prev).sort()):'-'
    if(!unicos.has(k))unicos.set(k,l)
   }
   rutas=rutas.flatMap(q=>[...unicos.values()].map(a=>[...q,a]))
   assert(rutas.length<20000)
  }
  for(const [i,l] of rutas.entries())for(const [prueba,test] of Object.entries(filtros))
   tasas.push({c,r,f,prueba,esc:i+1,total:rutas.length,...exacta(l,test)})
 }
 tabla('competirTrama',detalle)
 tabla('efectoTrama',tasas)
 tabla('soporteTrama',soporte)
}

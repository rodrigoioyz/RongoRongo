'use strict'
// B981. La proyección de cada grupo se calcula sin mirar hua, huaga, ki ni los otros resultados.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const claves={1:/\b[fh]enua\b/,5:/\bhau tea\b/,7:/\brei\b/,8:/\b(raa|hetuu)\b/,40:/\bmarama\b/,53:/\bua\b/,70:/\bvai\b/,95:/\bnuku\b/,280:/\bhonu\b/,600:/\bmanu\b/,700:/\b(ika|kahi)\b/,755:/\btara\b/,760:/\bmoko\b/}
const F=[],R=[],U=[],B=[],M=[]
function puntos(g,w,omitir,banda){
 const l=[{i:0,j:0,n:0,d:0,camino:[]}]
 for(let h=0;h<g.length;h++){
  const t=g[h],x=t.x
  if(t.n!==1||!claves[x]||x===omitir)continue
  for(let k=0;k<w.length;k++){
   if(!claves[x].test(w[k])||Math.abs(t.W-k-1)>banda)continue
   const b=l.filter(t=>t.i<h+1&&t.j<k+1).sort((u,v)=>v.n-u.n||u.d-v.d)[0]
   l.push({i:h+1,j:k+1,n:b.n+1,d:b.d+Math.abs(t.W-k-1),camino:[...b.camino,{i:h+1,j:k+1,x}]})
  }
 }
 return [{i:0,j:0,x:0},...l.sort((u,v)=>v.n-u.n||u.d-v.d)[0].camino,{i:g.length+1,j:w.length+1,x:0}]
}
function ubicar(A,h){
 const b=A.findIndex(z=>z.i>h),l=A[b-1],r=A[b]
 assert(l.i<h&&r.i>h)
 const q=l.j+(h-l.i)*(r.j-l.j)/(r.i-l.i)
 return {q,extremos:+!!l.x + +!!r.x,antes:[l.x,l.i,l.j].join('/'),despues:[r.x,r.i,r.j].join('/')}
}
const clas=t=>{
 let s=t.raw.replace(/(^|[.:])0+(?=\d)/g,'$1')
 if(t.xs.includes(74)){
  if(s==='74')return 'aislado'
  if(s==='6.74f')return 'manoF'
  if(s==='6.74')return 'mano'
  if(/(^|[.:])74f($|[.:])/.test(s))return 'fOtros'
  if(/(^|[.:])74($|[.:])/.test(s))return 'lisoOtros'
  return 'letras'
 }
 if(t.xs.includes(37))return '37'
 if(t.xs.includes(79))return '79'
}
const objetivos={hua:/\bhua\b/,huaga:/\bhuaga\b/,huaaga:/\bhuaaga\b/,kahui:/\bkahui\b/,hipu:/\b(hipu|hipuga)\b/,hue:/\bhue\b/,ipu:/\bipu\b/,kiTe:/\bki te\b/,rima:/\brima\b/}
const f=v=>+v.toFixed(3)
for(const c of ed){
 const D=datos(c)
 for(const banda of [4,2,7])for(const {id,g,y}of D){
  const w=y.map(glosa),a=puntos(g,w,null,banda)
  if(banda===4){
   for(const t of a.filter(t=>t.x))B.push({c,id,ref:g[t.i-1].ref,x:t.x,W:t.j,v:w[t.j-1]})
   const h=new Map()
   for(const [i,t]of g.entries())if(t.n===1&&claves[t.x]){
    if(!h.has(t.x))h.set(t.x,puntos(g,w,t.x,4))
    const u=ubicar(h.get(t.x),i+1)
    const hit=q=>+w.some((s,j)=>Math.abs(j+1-q)<=1.000001&&claves[t.x].test(s))
    M.push({c,id,x:t.x,extremos:u.extremos,lineal:hit(t.W),fraccion:hit(.5+(i+.5)*w.length/g.length),local:hit(u.q),redondeado:hit(Math.round(u.q))})
   }
  }
  for(const [i,t]of g.entries()){
   const clase=clas(t)
   if(!clase)continue
   const u=ubicar(a,i+1)
   for(const radio of [1,0.5,1.5]){
    const v=w.flatMap((s,j)=>Math.abs(j+1-u.q)<=radio+1e-6?[s]:[]),z={c,id,ref:t.ref,raw:t.raw,clase,banda,radio,...u,q:f(u.q),voz:v.join(' / ')||'-'}
    for(const [x,re]of Object.entries(objetivos))z[x]=+v.some(s=>re.test(s))
    z.familia=+(z.hua||z.huaga);z.ambas=+(z.hua&&z.huaga);z.calabaza=+(z.hipu||z.hue||z.ipu)
    R.push(z)
   }
  }
 }
 for(const zona of ['todo','sinPar','dosExtremos','A','B','C','E'])for(const banda of [4,2,7])for(const radio of [1,0.5,1.5]){
  const a=R.filter(t=>t.c===c&&t.banda===banda&&t.radio===radio&&(zona==='todo'||zona==='sinPar'&&!['Br9','Bv3'].includes(t.id)||zona==='dosExtremos'&&t.extremos===2||zona===t.id[0]))
  for(const clase of new Set(a.map(t=>t.clase))){
   const l=a.filter(t=>t.clase===clase)
   F.push({c,zona,banda,radio,clase,n:l.length,...Object.fromEntries([...Object.keys(objetivos),'familia','ambas','calabaza'].map(k=>[k,l.filter(t=>t[k]).length]))})
  }
 }
 for(const x of ['todos',...Object.keys(claves)])for(const e of ['todos',2]){
  const a=M.filter(t=>t.c===c&&(x==='todos'||t.x===+x)&&(e==='todos'||t.extremos===e))
  U.push({c,x,e,n:a.length,lineal:a.filter(t=>t.lineal).length,fraccion:a.filter(t=>t.fraccion).length,local:a.filter(t=>t.local).length,redondeado:a.filter(t=>t.redondeado).length})
 }
}
tabla('referencias074',B);tabla('proyeccion074',R.filter(t=>t.banda===4&&t.radio===1));tabla('clases074',F);tabla('calibracion074',U)

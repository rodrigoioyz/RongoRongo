'use strict'
// B890. Buscar una consecuencia observable de las propuestas silábicas.
const {tabla,assert}=require('./base.cjs')
const {ed,ok}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const {S}=require('./tupu.cjs')
const {evaluar}=require('./tasasPunta.cjs')
const a=[],b=[],p=[],externos=[],detalle=[],libres=[]
const inventario=['ma','tu','ti','i','he','ho','ko','hu','ki']
const contaminantes=['ihe','iheihe','huki','hokohuki','tuu','toga','avaga','tau','henua','kiore','toki','rei']
const pruebas={ma_suelta:L=>L.includes('ma'),mata:L=>L.some(w=>w.startsWith('mata')),mata_exacta:L=>L.includes('mata'),
 ti_tu:L=>L.some(w=>/^t[ui]/.test(w)&&w.length>2)}
for(const pref of inventario)pruebas[pref]=L=>L.some(w=>w.startsWith(pref)&&w.length>2)
const zonas={todo:()=>true,sinE:id=>id[0]!=='E',sinA:id=>id[0]!=='A'}
for(const c of ed){
 const D=datos(c)
 for(const [id,A] of S[c])for(const [j,t] of A.entries()){
  const u=A[j+1]
  if(t.x===4&&u?.k>1&&[430,431,670].includes(u.x))externos.push({c,id,ref:t.ref,k:t.k,forma:t.raw})
 }
 for(const [k,f] of Object.entries(pruebas)){
  let g=0,n=0,esp=0,exito=0
  for(const {id,y,g:G} of D){
   const L=y.map(palabras),limpia=w=>!w.some(x=>contaminantes.includes(x))
   const V=L.map((_,j)=>L.slice(Math.max(0,j-2),j+3))
   const candidato=V.map(v=>v.every(limpia))
   const m=candidato.filter(Boolean).length
   const u=V.filter((v,i)=>candidato[i]&&v.some(f)).length
   for(const t of G.filter(t=>t.n===1&&t.x===4)){
    const v=V[t.W-1],ok=candidato[t.W-1]
    if(k==='ti'&&v.some(w=>limpia(w)&&f(w)))detalle.push({c,id,G:t.g,centro:t.W,forma:t.raw,voz:v.map(w=>w.join(' ')).join(' / '),limpia:+ok})
    if(!ok)continue
    g++;n+=+v.some(f);esp+=u/m;exito+=+(u>0)
   }
  }
  libres.push({c,k,g,gruposLineaElegible:exito,obs:n,esperado:+esp.toFixed(4)})
 }
 for(const {id,g,y} of D)for(const t of g){
  const j=t.xs.findIndex((x,i)=>x===4&&[430,431,670].includes(t.xs[i+1]))
  if(j<0)continue
  const w=y.flatMap((w,k)=>pruebas.mata(palabras(w))?[k+1]:[])
  b.push({c,id,G:t.g,forma:t.raw,k:j+1,centro:t.W,distancia:w.length?Math.min(...w.map(n=>Math.abs(n-t.W))):'-',Wmata:w.join('/')||'-',ventana:y.slice(Math.max(0,t.W-3),t.W+2).map(w=>palabras(w).join(' ')).join(' / ')})
 }
 for(const modo of ['familia','simple','depurado']){
  const signos=modo==='familia'?[4,10,22]:[4]
  const test=modo==='depurado'?Object.fromEntries(Object.entries(pruebas).map(([k,f])=>[k,L=>!L.some(t=>contaminantes.includes(t))&&f(L)])):pruebas
  const U=modo==='familia'?D:D.map(t=>({...t,g:t.g.map(q=>q.n===1?q:{...q,xs:[]})}))
  const r=evaluar(c,U,test,signos,[1,2,3],zonas).salida
  a.push(...r.map(t=>({modo,...t})))
 }
 if(c==='RRC'){
  const signos=[...new Set(D.flatMap(t=>t.g.flatMap(q=>q.xs.filter(ok))))].sort((x,y)=>x-y)
  const r=evaluar(c,D,pruebas,signos,[2],{todo:()=>true}).salida
  for(const k of Object.keys(pruebas)){
   const L=r.filter(t=>t.k===k&&t.G>=20).sort((x,y)=>y.exceso_pp-x.exceso_pp||x.x-y.x)
   L.forEach((t,i)=>{if(i<5||t.x===4)p.push({k,orden:i+1,de:L.length,x:t.x,G:t.G,ob:t.ob,esp:t.esp,exceso_pp:t.exceso_pp})})
  }
 }
}
assert(b.filter(t=>t.c==='RRC'&&t.id[0]!=='E').length===1)
tabla('pruebasSilaba',a)
tabla('compuestosMata',b)
tabla('rivalesSilaba',p)
tabla('controlTi',detalle)
tabla('ventanasLimpias',libres)
tabla('inventarioMata',externos)

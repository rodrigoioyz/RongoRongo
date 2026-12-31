+'use strict'
// B875. Proyectar cada G sin mirar palabras. Un G se consume una sola vez por contraste.
const {tabla,assert}=require('./base.cjs')
const {filas,glosa}=require('./tupu.cjs')
const {orden}=require('./numeroLocal.cjs')
const {ed,ok}=require('./tercera003.cjs')
const doble=w=>w.length===3&&w[0]===95&&w[1]===95&&w[2]===219
const simple=w=>!doble(w)&&w.some((z,i)=>z===95&&w[i+1]===219)
const clases={doble,simple,ambos:w=>doble(w)||simple(w),junto:w=>w.includes(544),otros:w=>w.includes(95)&&!simple(w)&&!doble(w)}
function datos(c){
 return filas.map(({id,y})=>{
  const a=orden(id,c)
  const g=a.map((t,i)=>({...t,W:1+Math.floor((i+.5)*y.length/a.length)}))
  const marcas=Object.fromEntries(Object.entries(clases).map(([k,prueba])=>[k,y.flatMap((w,i)=>prueba(w)?[i+1]:[])]))
  return {id,y,g,marcas}
 })
}
// Máximo número de parejas admisibles en dos listas ordenadas. Los empates no deciden lecturas.
function emparejar(G,W,r){
 let j=0,n=0
 for(const w of W){
  while(j<G.length&&G[j]<w-r)j++
  if(j<G.length&&G[j]<=w+r){j++;n++}
 }
 return n
}
const graf={cuatro:t=>t.xs.includes(4),solo4:t=>t.n===1&&t.x===4,dos4:t=>t.xs.filter(z=>z===4).length>=2,
 dosB:t=>t.raw==='2b.2b',previo2:t=>t.xs.includes(2)||t.xs.includes(20),estrella:t=>t.x===80||t.raw==='8.8'}
const zonas={todo:()=>true,fueraAa7:id=>id!=='Aa7',Aa7:id=>id==='Aa7',Ab8:id=>id==='Ab8',sinAmbas:id=>!['Aa7','Ab8'].includes(id)}
function prueba(L,k,cond,r){
 let obs=0,n=0,nG=0,dist=[1]
 for(const {y,g,marcas} of L){
  const W=marcas[k],G=g.filter(cond).map(t=>t.W)
  if(!W.length)continue
  n+=W.length;nG+=G.length
  const hist=Array(W.length+1).fill(0)
  for(let s=0;s<y.length;s++){
   const b=s?W.map(v=>(v-1+s)%y.length+1).sort((a,b)=>a-b):W
   const hit=emparejar(G,b,r)
   if(!s)obs+=hit
   hist[hit]++
  }
  const b=Array(dist.length+hist.length-1).fill(0)
  dist.forEach((p,i)=>hist.forEach((f,j)=>b[i+j]+=p*f/y.length))
  dist=b
 }
 const red=x=>+x.toPrecision(7)
 return {n,nG,obs,esperado:red(dist.reduce((s,p,i)=>s+p*i,0)),cola:red(dist.slice(obs).reduce((s,p)=>s+p,0))}
}
module.exports={doble,simple,clases,datos,emparejar}
if(require.main===module){
 const resultados=[],puestos=[],casos=[]
 for(const c of ed){
  const D=datos(c)
  for(const {id,y,g,marcas} of D)for(const k of ['doble','simple','junto'])for(const W of marcas[k]){
   const cerca=g.filter(t=>Math.abs(t.W-W)<=4)
   const hit=cerca.filter(graf.cuatro)
   const ant=g.filter(t=>t.W<=W&&t.W>=W-5)
   casos.push({c,id,k,W,voz:glosa(y[W-1]),G4:hit.map(t=>t.g+'='+t.raw).join('/'),dist:hit.map(t=>t.W-W).join('/'),doble4:hit.filter(graf.dos4).length,
    estrella:ant.filter(graf.estrella).map(t=>t.g).join('/'),dosB:c==='RRC'?ant.filter(graf.dosB).map(t=>t.g).join('/'):'NA',
    grupos:cerca.map(t=>t.g+'='+t.raw).join(' ')})
  }
  for(const [zona,f] of Object.entries(zonas)){
   const L=D.filter(t=>f(t.id))
   for(const k of Object.keys(clases)){
    if(!L.some(t=>t.marcas[k].length))continue
    for(const [g,cond] of Object.entries(graf)){
     if(g==='dosB'&&c!=='RRC'||(k==='otros'||k==='junto')&&g!=='cuatro')continue
     for(let r=0;r<=4;r++)resultados.push({c,zona,k,g,r,...prueba(L,k,cond,r)})
    }
   }
   if(!['todo','fueraAa7'].includes(zona))continue
   for(const k of ['doble','ambos']){
    const L1=L.filter(t=>t.marcas[k].length)
    const xs=[...new Set(L1.flatMap(t=>t.g.flatMap(u=>u.xs.filter(ok))))]
    const rivales=xs.map(x=>({c,zona,k,x,...prueba(L1,k,t=>t.xs.includes(x),2)})).sort((a,b)=>b.obs-a.obs||a.nG-b.nG||a.x-b.x)
    puestos.push(...rivales.slice(0,10).map((t,i)=>({...t,orden:i+1,tipos:xs.length})))
   }
  }
 }
 assert(casos.filter(t=>t.c==='RRC'&&t.k==='doble').length===8)
 tabla('cierresIhe',casos)
 tabla('rivalesIhe',puestos)
 for(const c of ed)tabla('ventanasIhe'+c,resultados.filter(t=>t.c===c))
}

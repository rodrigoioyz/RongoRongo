+'use strict'
// B876. Repetir la selección del mejor código en cada desplazamiento, sin cambiar los signos.
const {tabla,assert}=require('./base.cjs')
const {ed,ok}=require('./tercera003.cjs')
const {datos,emparejar}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs')
const sal=[],especificidad=[],serie=[]
const red=x=>+x.toPrecision(7)
function giros({g,y},W,cond,r){
 const G=g.filter(cond).map(t=>t.W)
 return y.map((_,s)=>emparejar(G,W.map(j=>(j-1+s)%y.length+1).sort((a,b)=>a-b),r))
}
for(const c of ed){
 const D=datos(c)
 for(const fuera of [0,1]){
  const L=D.filter(t=>t.marcas.doble.length&&(!fuera||t.id!=='Aa7'))
  const xs=[...new Set(L.flatMap(t=>t.g.flatMap(z=>z.xs.filter(ok))))]
  for(const r of [1,2,3]){
   const k=xs.map(x=>L.map(t=>giros(t,t.marcas.doble,z=>z.xs.includes(x),r)))
   const obs=k[xs.indexOf(4)].reduce((s,a)=>s+a[0],0)
   const top=Math.max(...k.map(v=>v.reduce((s,a)=>s+a[0],0)))
   // Para el umbral obs basta evaluar aquellos cuyo máximo posible alcanza obs.
   const R=k.filter(v=>v.reduce((s,a)=>s+Math.max(...a),0)>=obs)
   let total=0,excede=0,fijo=0
   const f=k[xs.indexOf(4)]
   for(let i=0;i<L[0].y.length;i++)for(let j=0;j<L[1].y.length;j++){
    const N=L[2]?.y.length||1
    for(let h=0;h<N;h++){
     total++
     if(f[0][i]+f[1][j]+(f[2]?.[h]||0)>=obs)fijo++
     for(const v of R)if(v[0][i]+v[1][j]+(v[2]?.[h]||0)>=obs){excede++;break}
    }
   }
   assert(fijo<=excede)
   sal.push({c,fuera,r,tipos:xs.length,obs,top,total,fijo,excede,p_fijo:red(fijo/total),p_max:red(excede/total)})
  }
 }
 // ¿Qué parte de la fórmula conserva el efecto fuera de las líneas con el doble?
 for(const zona of ['todas','sin_Aa7_Ab5_Ab8','fuera_A'])for(const [tipo,p] of Object.entries({
  ma_to_ihe:w=>glosa(w)==='ma to ihe',
  ihe_sin_tau:w=>w.includes(95)&&!w.includes(219),
  tau_sin_ihe:w=>w.includes(219)&&!w.includes(95)&&!w.includes(544),
  ihe_y_tau:w=>w.includes(95)&&w.includes(219),
  hokohuki:w=>w.includes(176)
 })){
  let n=0,h=0,lineas=0,media=0,dist=[1]
  for(const t of D){
   if(zona==='sin_Aa7_Ab5_Ab8'&&t.marcas.doble.length||zona==='fuera_A'&&t.id[0]==='A')continue
   const W=t.y.flatMap((w,i)=>p(w)?[i+1]:[])
   if(!W.length)continue
   const b=giros(t,W,z=>z.xs.includes(4),2)
   n+=W.length;h+=b[0];lineas++;media+=b.reduce((s,v)=>s+v,0)/b.length
   const v=Array(dist.length+W.length).fill(0)
   dist.forEach((z,i)=>b.forEach(k=>v[i+k]+=z/b.length))
   dist=v
  }
  especificidad.push({c,zona,tipo,lineas,n,h,esperados:red(media),cola:red(dist.slice(h).reduce((a,b)=>a+b,0))})
 }
 const a=D.find(t=>t.id==='Ab8'),G=a.g.filter(t=>t.xs.includes(4)),W=[...a.marcas.ambos,...a.marcas.junto].sort((a,b)=>a-b)
 assert.equal(G.length,W.length)
 W.forEach((w,i)=>{const t=G[i];serie.push({c,G:t.g,raw:t.raw,antes:a.g[a.g.indexOf(t)-1].raw,despues:a.g[a.g.indexOf(t)+1].raw,centro:t.W,W:w,dif:t.W-w,voz:glosa(a.y[w-1]),sigue:glosa(a.y[w])})})
}
tabla('azarIhe',sal)
tabla('partesIhe',especificidad)
tabla('sieteAb8',serie)

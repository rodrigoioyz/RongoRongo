'use strict'
// Control posterior a B636. Se conservan los resultados de las 4.999 permutaciones.
// node variantes/exactas.cjs ../revision/spaelti
const assert=require('node:assert/strict')
const {cargar,cos,agrupar,media,red}=require('./trazos.cjs')
const {todos}=cargar(process.argv[2])
const eps=1e-11
const suma=v=>v.reduce((a,b)=>a+b,0)
function* elegir(n,k,i=0,t=[]){
 if(!k){yield t;return}
 for(let j=i;j<=n-k;j++)yield* elegir(n,k-1,j+1,[...t,j])
}
function binomios(n,k){
 const c=[[1]]
 for(let i=1;i<=n;i++){
  c[i]=[1]
  for(let j=1;j<=Math.min(k,i);j++)c[i][j]=c[i-1][j-1]+(c[i-1][j]||0)
 }
 return c
}
// Fijada la clase positiva de la primera pieza, en la segunda se conocen
// los rangos en ambas series. Al volver, cada comparación de la primera
// pieza depende del signo de una suma de diferencias de cosenos centradas.
function preparar(matrices,positivos,n){
 const rangos=Array(n).fill(0),deltas=[]
 for(const m of matrices){
  const pos=m.filter((_,i)=>positivos.includes(i)),neg=m.filter((_,i)=>!positivos.includes(i))
  const scores=rangos.map((_,i)=>media(pos.map(t=>t[i]))-media(neg.map(t=>t[i])))
  const orden=scores.map((_,i)=>i).sort((i,j)=>scores[i]-scores[j])
  for(const [r,i] of orden.entries()){
   if(r)assert(scores[i]-scores[orden[r-1]]>eps,'Revisar un posible empate en los rangos')
   rangos[i]+=r
  }
  for(const p of pos)for(const q of neg){
   const dif=p.map((x,i)=>x-q[i]),mu=media(dif)
   deltas.push(dif.map(v=>v-mu))
  }
 }
 return {rangos,deltas}
}
// w y v son los productos de los tamaños de las dos clases en cada pieza.
// Se trabaja con numeradores enteros sobre el denominador 4*w*v.
function numerador({rangos,deltas},pos,w,v){
 const ida=suma(pos.map(i=>rangos[i]))-pos.length*(pos.length-1)
 const vuelta=deltas.map(d=>suma(pos.map(i=>d[i])))
 assert(vuelta.every(x=>Math.abs(x)>eps),'Revisar un posible empate en la vuelta')
 return w*ida+v*vuelta.filter(x=>x>0).length
}
function contar({rangos,deltas},k,w,v,umbral,c){
 const n=rangos.length,m=deltas.length
 const orden=rangos.map((_,i)=>i).sort((a,b)=>rangos[b]-rangos[a])
 const pref=[0]
 for(const i of orden)pref.push(pref.at(-1)+w*rangos[i])
 // Para cada sufijo y cada número de plazas libres, sumar las j menores
 // y las j mayores diferencias da cotas válidas para cada comparación.
 const min=[],max=[],x=orden.map(i=>Float64Array.from(deltas,d=>d[i]))
 for(let i=0;i<n;i++){
  const cols=deltas.map(d=>orden.slice(i).map(t=>d[t]).sort((a,b)=>a-b))
  for(let j=1;j<=Math.min(k,n-i);j++){
   const h=i*(k+1)+j
   min[h]=Float64Array.from(cols,a=>suma(a.slice(0,j)))
   max[h]=Float64Array.from(cols,a=>suma(a.slice(-j)))
  }
 }
 const estado=Array.from({length:k+1},()=>new Float64Array(m))
 let favorables=0
 function visitar(i,j,ida){
  let techo=ida+pref[i+j]-pref[i]+m*v
  if(techo<umbral)return
  const par=estado[j]
  if(!j){
   for(let t=0;t<m;t++){
    if(Math.abs(par[t])<=eps)throw Error('Revisar un posible empate en la vuelta')
    if(par[t]<0){techo-=v;if(techo<umbral)return}
   }
   favorables++
   return
  }
  let piso=ida+pref[n]-pref[n-j]
  const h=i*(k+1)+j,lo=min[h],hi=max[h]
  for(let t=0;t<m;t++){
   if(par[t]+hi[t]<-eps){techo-=v;if(techo<umbral)return}
   else if(par[t]+lo[t]>eps)piso+=v
  }
  if(piso>=umbral){favorables+=c[n-i][j];return}
  if(n-i===j)throw Error('Revisar un posible empate en la vuelta')
  const hijo=estado[j-1],a=x[i]
  for(let t=0;t<m;t++)hijo[t]=par[t]+a[t]
  visitar(i+1,j-1,ida+w*rangos[orden[i]])
  visitar(i+1,j,ida)
 }
 visitar(0,k,-w*k*(k-1))
 return favorables
}
function exacta(forma){
 const datos=todos.filter(t=>[forma,forma.slice(0,3)].includes(t.forma))
 const grupos=[...agrupar(datos,t=>t.o).values()].filter(g=>new Set(g.map(t=>t.forma)).size===2)
 assert.equal(grupos.length,2)
 const [a,b]=grupos.sort((x,y)=>x.length-y.length)
 const pos=g=>g.flatMap((t,i)=>t.forma===forma?[i]:[])
 const pa=pos(a),pb=pos(b),n=b.length,k=pb.length
 const w=pa.length*(a.length-pa.length),v=k*(n-k),denominador=4*w*v
 const matrices=[['b','f'],['f','b']].map(([u,z])=>a.map(r=>b.map(t=>cos(r[u],t[z]))))
 const observado=numerador(preparar(matrices,pa,n),pb,w,v)
 const c=binomios(n,k),total=c[n][k]*binomios(a.length,pa.length)[a.length][pa.length]
 assert(Number.isSafeInteger(total))
 let ge=0,bruta=0
 for(const p of elegir(a.length,pa.length)){
  const d=preparar(matrices,p,n)
  ge+=contar(d,k,w,v,observado,c)
  if(total<=50000)for(const q of elegir(n,k))bruta+=+(numerador(d,q,w,v)>=observado)
 }
 if(total<=50000)assert.equal(ge,bruta)
 assert(ge>=1&&ge<=total)
 return {forma,por:[a,b].map(g=>[g[0].o,g.length-pos(g).length,pos(g).length]),
  observado,denominador,auc:red(observado/denominador),ge,total,colaExacta:ge/total,
  enumeracionDirecta:total<=50000}
}
const salida=['063y','306s','380y','700x'].map(exacta)
console.log(JSON.stringify(salida,null,2))

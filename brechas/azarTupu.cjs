'use strict'
// B862. Calibración retrospectiva del barrido de B856. Repetir la selección en cada permutación.
const {tabla,assert,frac}=require('./base.cjs')
const {filas}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const R=9999,semilla=862310
const salida=[]
for(const muestra of ['todas','sin_kihikihi'])for(const criterio of ['pieza','pieza_y_longitud']){
 const L=filas.filter(r=>muestra==='todas'||!r.kihikihi)
 const ids='ABCE',pieza=L.map(t=>ids.indexOf(t.id[0])),n=L.length
 const positivos=L.map(t=>+!!t.tupu),p=positivos.reduce((a,b)=>a+b),q=n-p
 const bloques=Array.from(ids,(_,j)=>L.map((t,i)=>i).filter(i=>pieza[i]===j))
 const estratos=bloques.flatMap(I=>{
  const w=I.map(i=>i).sort((a,b)=>L[a].y.flat().length-L[b].y.flat().length||a-b),m=w.length>>1
  return criterio==='pieza'?[I]:[w.slice(0,m),w.slice(m)]
 })
 const tests=ed.map(c=>{
  const xs=[...new Set(L.flatMap(t=>Object.keys(t.freq[c]).map(Number)))].sort((a,b)=>a-b)
  const signo=L.map(r=>xs.map((x,j)=>r.freq[c][x]?j:-1).filter(j=>j>=0))
  const en=L.map(r=>xs.map(x=>+!!r.freq[c][x]))
  const hold=bloques.map((I,h)=>{
   const libres=L.map((r,i)=>i).filter(i=>pieza[i]!==h)
   const m=libres.length,k=libres.reduce((s,i)=>s+positivos[i],0)
   const f=xs.map((_,j)=>libres.reduce((s,i)=>s+en[i][j],0))
   return {I,m,k,f,indices:f.map((t,i)=>t?i:-1).filter(i=>i>=0)}
  })
  const a=new Int16Array(xs.length),b=hold.map(()=>new Int16Array(xs.length))
  function puntaje(y){
   a.fill(0)
   for(const r of b)r.fill(0)
   for(let i=0;i<n;i++)if(y[i])for(const j of signo[i]){a[j]++;b[pieza[i]][j]++}
   let score=0
   for(const [h,{I,m,k,f,indices}] of hold.entries()){
    let max=-Infinity,tp=-1,best=-1
    for(const j of indices){
     const v=a[j]-b[h][j],num=v*m-f[j]*k
     if(num>max||num===max&&v>tp){max=num;tp=v;best=j}
    }
    for(const i of I)if(en[i][best])score+=y[i]?q:-p
   }
   return score
  }
  const s=puntaje(positivos),media=u=>frac(p*q+u,2*p*q)
  const publicado=require('node:fs').readFileSync(__dirname+'/tupuReserva.tsv','utf8').split(/\r?\n/).find(r=>r.startsWith([c,muestra,'tupu','total'].join('\t')+'\t'))
  assert.equal(media(s),Number(publicado.split('\t').at(-1)))
  return {c,puntaje,media,s,valores:[]}
 })
 let estado=semilla
 function azar(){
  estado^=estado<<13;estado^=estado>>>17;estado^=estado<<5
  return (estado>>>0)/4294967296
 }
 for(let rep=0;rep<R;rep++){
  const y=positivos.slice()
  for(const I of estratos)for(let i=I.length-1;i>0;i--){
   const u=I[i],v=I[Math.floor(azar()*(i+1))],r=y[u];y[u]=y[v];y[v]=r
  }
  for(const t of tests)t.valores.push(t.puntaje(y))
 }
 const maximos=Array.from({length:R},(_,i)=>Math.max(...tests.map(t=>t.valores[i])))
 for(const {c,media,s,valores} of tests){
  const mayores=valores.filter(v=>v>=s).length,ajustados=maximos.filter(v=>v>=s).length
  valores.sort((a,b)=>a-b)
  salida.push({muestra,criterio,c,n,p,R,semilla,observado:media(s),mediana:media(valores[R>>1]),q95:media(valores[Math.floor(.95*R)]),mayores_o_iguales:mayores,cola:frac(1+mayores,R+1),cola_max4:frac(1+ajustados,R+1)})
 }
}
tabla('azarTupu',salida)

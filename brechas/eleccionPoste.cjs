'use strict'
// B901. No se entrega el nombre de la palabra al algoritmo de emparejamiento.
const {tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs')
const {serie}=require('./crucePoste.cjs')
const {palabras}=require('./marcasPunta.cjs')
const voz=w=>palabras(w).filter(x=>['rima','toga'].includes(x)).join('+')
function opciones(G,W,r){
 let sol=[],n=-1,d=Infinity
 function busca(i,j,s,c){
  if(i===G.length){
   const m=s.length
   if(m>n||m===n&&c<d){n=m;d=c;sol=[]}
   if(n===m&&c===d)sol.push(s)
   return
  }
  busca(i+1,j,s,c)
  for(let k=j;k<W.length;k++){
   const delta=Math.abs(G[i]-W[k])
   if(delta<=r)busca(i+1,k+1,s.concat([[i,W[k]]]),c+delta)
  }
 }
 busca(0,0,[],0)
 return sol
}
module.exports={voz,opciones}
if(require.main===module){
 const sal=[],tab=[]
 for(const c of ['T','D1','D2'])for(const r of [0,1,2,3]){
  const filas=[]
  for(const {id,L,y} of serie(c)){
   if(!L.length)continue
   const W=y.flatMap((w,j)=>voz(w)?[j+1]:[])
   // Ab8 W73 contiene ambas voces. Queda fuera de todos los radios admisibles.
   assert(W.every(j=>!voz(y[j-1]).includes('+')||L.every(t=>Math.abs(t.W-j)>r)))
   const opt=opciones(L.map(t=>t.W),W,r)
   const res=opt.map((sol,k)=>{
    const v={n:L.length,asig:sol.length,base:0,fin:0,distingue:0,n4:0,toga4:0,rima4:0,n73:0,rima73:0,toga73:0}
    assert(new Set(sol.map(([i,j])=>j)).size===sol.length)
    for(const [i,t] of L.entries()){
     const j=sol.find(a=>a[0]===i)?.[1],w=j?voz(y[j-1]):'-'
     const a=t.x===4?'toga':'rima',b=t.xs[1]===6?'rima':'toga'
     v['n'+t.x]++
     if(j){v.base+=+(a===w);v.fin+=+(b===w);v.distingue+=+(a!==b);v[w+t.x]++}
     if(r===2)sal.push({c,id,g:t.g,forma:t.raw,centro:t.W,opcion:k+1,opciones:opt.length,W:j||'-',desvio:j?j-t.W:'-',voz:w,segmento:j?glosa(y[j-1]):'-',porBase:a,porFin:b})
    }
    return v
   })
   filas.push({id,res})
  }
  for(const [zona,f] of Object.entries({todo:id=>true,sinBv10:id=>id!=='Bv10',sinB:id=>id[0]!=='B',sinAa2Bv10:id=>!['Aa2','Bv10'].includes(id),...Object.fromEntries([...'ABCE'].map(q=>[q,id=>id!=='Bv10'&&id[0]===q]))})){
   const L=filas.filter(t=>f(t.id)),v={c,r,zona,lineas:L.length,empates:L.filter(t=>t.res.length>1).length}
   for(const key of Object.keys(filas[0].res[0])){
    const suma=func=>L.reduce((s,t)=>s+func(...t.res.map(q=>q[key])),0)
    const a=suma(Math.min),b=suma(Math.max)
    v[key]=a===b?a:a+'..'+b
   }
   tab.push(v)
  }
 }
 tabla('eleccionPoste',sal)
 tabla('tasasPoste',tab)
}

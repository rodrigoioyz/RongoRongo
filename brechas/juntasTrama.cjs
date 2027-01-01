'use strict'
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {palabras}=require('./marcasPunta.cjs'),{ed}=require('./tercera003.cjs'),{par}=require('./matrizTrama.cjs')
// Se salta cada G o se elige un intervalo oral. Saltar W está implícito, sin duplicar caminos.
function optimos(G,W,r){
 const memo=new Map()
 function solve(i,min){
  if(i===G.length)return {n:0,d:0,L:[[]]}
  const k=i+','+min
  if(memo.has(k))return memo.get(k)
  let best=solve(i+1,min)
  for(const w of W)if(w.a>=min){
   const delta=Math.abs(G[i].W-(w.a+w.b)/2)
   if(delta>r)continue
   const q=solve(i+1,w.b+1),n=q.n+1,d=q.d+delta
   if(n<best.n||n===best.n&&d>best.d)continue
   const L=q.L.map(p=>[[G[i],w],...p])
   best={n,d,L:n===best.n&&d===best.d?best.L.concat(L):L}
   assert(best.L.length<100000)
  }
  memo.set(k,best)
  return best
 }
 return solve(0,1)
}
function candidatas(y,f){
 const A=y.map(w=>palabras(w).map(s=>f&&s==='fenua'?'henua':s))
 const tiene=(a,s)=>a.includes(s),W=[]
 for(let j=0;j<A.length;j++)for(let b=j;b<=Math.min(j+1,A.length-1);b++){
  const v=A.slice(j,b+1),s=v.flat()
  if(!tiene(s,'rima')||!tiene(s,'henua')||j!==b&&v.some(t=>tiene(t,'rima')&&tiene(t,'henua')))continue
  const a=s.indexOf('henua'),orden=a<s.indexOf('rima')?'BM':'MB'
  W.push({a:j+1,b:b+1,orden,ki:+(s[a-2]==='ki'&&s[a-1]==='te'),texto:y.slice(j,b+1).map(w=>palabras(w).join(' ')).join(' / ')})
 }
 return W
}
module.exports={optimos,candidatas}
if(require.main===module){
 const detalles=[],tasas=[],sin=[]
 for(const c of ed)for(const f of [0,1])for(const modo of ['base','amplio','manos'])for(const r of [0,1,2,3]){
  let n=0,lo=0,hi=0,certero=0,ambiguo=0,posibles=0,conPar=0
  for(const {id,y,g} of datos(c)){
   const G=g.filter(t=>modo==='manos'?t.xs.includes(6):modo==='base'?par(t,c)?.base:par(t,c))
   if(!G.length)continue
   const W=candidatas(y,f).filter(w=>w.b>w.a)
   const {L,n:k}=optimos(G,W,r)
   if(!f&&r===2&&modo==='amplio')for(const t of G)if(!L.some(l=>l.some(([u])=>t===u)))sin.push({c,id,ref:t.ref,raw:t.raw,centro:t.W,candidatas:W.map(w=>w.a+'-'+w.b).join('|')||'-'})
   if(!k)continue
   const punt=[]
   for(const [j,l] of L.entries()){
    let ac=0
    for(const [t,w] of l){
     const q=par(t,c),ok=q?+(q.orden===w.orden):'-'
     if(ok===1)ac++
     detalles.push({c,f,modo,r,id,ruta:j+1,total:L.length,ref:t.ref,raw:t.raw,centro:t.W,a:w.a,b:w.b,graf:q?.orden||'-',oral:w.orden,ok,ki:w.ki,texto:w.texto})
    }
    punt.push(ac)
   }
   n+=k;lo+=Math.min(...punt);hi+=Math.max(...punt)
   if(L.length===1)certero+=k
   else ambiguo++
   posibles+=L.length
   conPar+=L.some(l=>l.some(([u])=>par(u,c)))
  }
  tasas.push({c,f,modo,r,n,lo,hi,certero,ambiguo,posibles,conPar})
 }
 tabla('paresJuntas',detalles)
 tabla('tasasJuntas',tasas)
 tabla('sinJuntas',sin)
}

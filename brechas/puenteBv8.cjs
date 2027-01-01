'use strict'
// B929. Extremos de un solo W. Interior de longitudes acotadas, incluidas omisiones como sensibilidad.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {palabras}=require('./marcasPunta.cjs'),{ed}=require('./tercera003.cjs')
const sec=[],res=[],juntas=[]
for(const c of ed){
 const {g,y}=datos(c).find(v=>v.id==='Bv8')
 for(let n=13;n<=26;n++){
  const t=g.find(z=>z.g===n)
  sec.push({c,G:n,ref:t.ref,raw:t.raw,centro:t.W})
  if(n===22)assert.deepEqual(t.xs,[6,1])
 }
 assert(!g.some(t=>c==='RRC'?/\b1\.hh?\b/.test(t.raw):t.xs.includes(11)))
}
const Y=datos('T').find(t=>t.id==='Bv8').y
for(const [a,w] of [[16,25],[15,25],[13,21]])for(const [min,max] of [[1,2],[1,3],[0,3]]){
 const owners=[],sets=['libre','ika','koti','ambas'].map(f=>({f,h:new Map(),n:0}))
 function paso(g,v){
  if(v+(26-g)*min>41||v+(26-g)*max<41)return
  if(g===26){
   for(const t of sets){
    if(['ika','ambas'].includes(t.f)&&owners[27]!==17)continue
    if(['koti','ambas'].includes(t.f)&&owners[39]!==24)continue
    t.n++
    const k=owners[35]+'-'+owners[36]
    t.h.set(k,(t.h.get(k)||0)+1)
   }
   return
  }
  for(let n=min;n<=max;n++){
   for(let j=v;j<v+n;j++)owners[j]=g
   paso(g+1,v+n)
  }
 }
 paso(a+1,w+1)
 for(const {f,h,n} of sets){
  const cuenta=fn=>[...h].reduce((s,[k,num])=>s+(fn(...k.split('-').map(Number))?num:0),0)
  const pref={a,w,min,max,f,n}
  res.push({...pref,g21:cuenta(x=>x===21),g22:cuenta(x=>x===22),g23:cuenta(x=>x===23),doble22:cuenta((x,y)=>x===22&&y===22),vecinos:cuenta((x,y)=>x===21&&y===22),dosLisas:cuenta((x,y)=>x>=21&&y<=22)})
  for(const [k,num]of h)juntas.push({...pref,grupos:k,num})
 }
}
assert.equal(res[0].n,84)
tabla('puenteBv8',res)
tabla('repartosBv8',juntas)
tabla('pasajeBv8',sec)
tabla('segmentosBv8',Y.slice(20,41).map((t,j)=>({W:21+j,texto:palabras(t).join(' ')})))

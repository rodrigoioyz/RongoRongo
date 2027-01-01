'use strict'
// B980. Comparar asignaciones enteras. G siempre corresponde al número impreso del catálogo.
const {datos}=require('./cierresIhe.cjs'),{glosa,S}=require('./tupu.cjs'),{tabla,assert}=require('./base.cjs'),{ed}=require('./tercera003.cjs')
const {repartir}=require('./huaga226.cjs')
const R=[],P=[],H=[],d=Object.fromEntries(ed.map(c=>[c,datos(c)]))
for(const c of ed){
 for(const [id,a]of S[c]){
  const g=a.filter(t=>t.k===1),hay=(t,x)=>t.raw.split(/[.:]/).some(s=>new RegExp('^0*'+x+'[a-z]*$','i').test(s))
  for(let i=1;i<g.length;i++){
   const a=g[i-1],b=g[i]
   if(a.g+1===b.g&&hay(a,22)&&hay(b,22)&&hay(a,74)!==hay(b,74))H.push({c,id,G:a.g,A:a.raw,B:b.raw})
  }
 }
}
function hacer(c,id,iz,de,objetivos){
 const {g,y}=d[c].find(t=>t.id===id),dir=id.startsWith('Ev')?-1:1
 const pos=k=>g.findIndex(t=>t.g===k)+1
 for(const [l,a] of iz)for(const [r,b] of de)for(const [min,max] of [[1,2],[0,2],[1,3],[0,3]]){
  const p=pos(l),q=r===0?g.length+1:pos(r)
  assert(p&&q>p&&a<b&&b<=y.length+1&&(!r||Math.sign(r-l)===dir))
  let n=0,todos=0
  const ac=objetivos.map(()=>0),solos=objetivos.map(()=>0),res=new Map()
  repartir(p,a,q,b,min,max,v=>{
   n++
   const z=objetivos.map(([w,k],i)=>{
    assert(w>a&&w<b&&pos(k)>p&&pos(k)<q)
    const hit=g[v[w]-1].g===k
    if(hit){ac[i]++;if(v[w-1]!==v[w]&&v[w+1]!==v[w])solos[i]++}
    return hit
   })
   if(z.every(Boolean))todos++
   const s=objetivos.map(([w])=>g[v[w]-1].g).join(' ')
   res.set(s,(res.get(s)||0)+1)
  })
  const clave={id,c,l,a,r,b,min,max}
  for(const [s,repartos]of res)P.push({...clave,G:s,repartos})
  const tag=(k,w)=>!k?'fin':g[pos(k)-1].raw+'='+glosa(y[w-1])
  R.push({...clave,n,todos,iz:tag(l,a),de:tag(r,b),W:objetivos.map(t=>t[0]).join(' '),G:objetivos.map(t=>t[1]).join(' '),aciertos:ac.join(' '),solos:solos.join(' '),texto:objetivos.map(([w,k])=>tag(k,w)).join(' / ')})
 }
}
hacer('RRC','Br6',[[38,45],[39,46]],[[42,54],[43,55],[44,56],[45,57]],[[48,40],[50,41],[51,41]])
hacer('RRC','Br8',[[39,41],[40,42]],[[42,44],[43,46]],[[43,41]])
hacer('T','Bv8',[[39,56]],[[42,59],[43,61],[0,62]],[[57,40],[58,41]])
hacer('RRC','Bv8',[[39,56]],[[41,59],[42,61],[0,62]],[[57,40],[58,40]])
hacer('RRC','Ca2',[[16,14]],[[21,18],[23,20]],[[16,19]])
hacer('RRC','Ca3',[[10,10],[13,12]],[[16,15],[17,16]],[[13,14]])
hacer('RRC','Aa8',[[44,53],[45,54]],[[48,57],[50,59]],[[55,46]])
hacer('RRC','Ab6',[[50,61],[51,62]],[[55,66],[56,67],[57,68]],[[63,52],[64,53],[65,54]])
hacer('RRC','Er4',[[34,49],[35,50]],[[38,52],[39,53]],[[51,36]])
hacer('RRC','Ev7',[[38,8]],[[36,10],[35,11],[34,12]],[[9,37]])
hacer('RRC','Ev7',[[4,42],[3,43]],[[1,45]],[[44,2]])
hacer('RRC','Bv11',[[8,8],[10,10]],[[12,12],[13,13]],[[11,11]])
hacer('RRC','Er4',[[23,30],[24,33]],[[26,37],[27,39]],[[36,25]])
tabla('limitesHua',R);tabla('mapasHua',P);tabla('doble022',H)
